import clientPromise from '../../lib/mongodb'; // Adjust path as needed
import { NextResponse } from 'next/server';
import { addSkus } from '../../lib/addSkus';
import { addPerTeCodes } from '../../lib/addPerTeCodes';
import { giveBack, takeStock } from '../../lib/stock';
import { DELIVERY_FEE } from '../../lib/money';
import { isPreview } from '../../seo-launch-policy.mjs';

export const revalidate = 10;

// Places a website order. The stock is taken first, on the server, from the one
// stock shared with the SCENTO ONE sales portal: if another customer or a sales
// rep took the last pieces a moment ago, nothing is saved and the customer is
// told what is left (409). The browser opens WhatsApp only after this succeeds.
export async function POST(request) {
    let db;
    let taken = [];
    try {
        const body = await request.json();
        const { inputs, items, total, code } = body;
        if (!Array.isArray(items) || items.length === 0 || items.length > 100) {
            return NextResponse.json({ error: 'Your bag is empty' }, { status: 400 });
        }

        const client = await clientPromise;
        db = client.db('test'); // Replace with your database name
        const collection = db.collection('Order'); // Replace with your collection name

        const stock = await takeStock(db, items, { tryOnly: isPreview() });
        if (!stock.ok && stock.busy) {
            return NextResponse.json({ error: 'Busy, please try again' }, { status: 503 });
        }
        if (!stock.ok) {
            return NextResponse.json({ error: 'Not enough stock', short: stock.short }, { status: 409 });
        }
        // A preview only tries the order: no stock was taken, and nothing is saved.
        if (isPreview()) return NextResponse.json({ success: true, oid: 'TEST' });
        taken = stock.taken;

        // Format current date
        const currentDate = new Date();
        const formattedDate = `${currentDate.getDate()}/${currentDate.toLocaleString('default', { month: 'long' })}/${currentDate.getFullYear()}`;

        // Look up each item's SDI code on the server (customers never send or see it)
        const staffItems = addPerTeCodes(await addSkus(db, items));

        // Insert the new order with the next order number. If another order took
        // the same number at the same moment, take the following one.
        for (let attempt = 0; attempt < 5; attempt++) {
            const lastOrder = await collection.find({}, { projection: { oid: 1 } }).sort({ oid: -1 }).limit(1).toArray();
            const nextOid = lastOrder.length > 0 ? lastOrder[0].oid + 1 : 1000;
            try {
                const result = await collection.insertOne({
                    oid: nextOid, // 👈 Add oid here
                    userInfo: staffItems,
                    cartItems: inputs,
                    total: total,
                    delivery: DELIVERY_FEE + "",
                    code: code,
                    date: formattedDate,
                });
                return NextResponse.json({ success: true, insertedId: result.insertedId, oid: nextOid });
            } catch (error) {
                if (error && error.code === 11000) continue;
                throw error;
            }
        }
        throw new Error('Could not get an order number');
    } catch (error) {
        console.error('Error inserting data into MongoDB:', error);
        // The order was not saved: put its stock back.
        if (db && taken.length) await giveBack(db, taken);
        return NextResponse.json({ error: 'Failed to insert data' }, { status: 500 });
    }
}
