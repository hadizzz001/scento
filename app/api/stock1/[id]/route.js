import clientPromise from '../../../lib/mongodb'; // Adjust path as needed
import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';

// Stock is lowered only by /api/sendOrder, on the server, when an order is
// saved (one stock shared with the SCENTO ONE sales portal). There is no
// public endpoint to change it.

export async function GET(request, { params }) {
  try {
    const [id, color] = params.id.split(',');
    console.log("productId:", id);
    console.log("color:", color);

    const client = await clientPromise;
    const db = client.db("test");
    const collection = db.collection("Product");

    // Find the product by ID and specific color
    const product = await collection.findOne(
      { 
        _id: new ObjectId(id),
        "color.color": color 
      },
      { projection: { color: 1 } }
    );

    if (!product) {
      return NextResponse.json({ error: "Product or color not found" }, { status: 404 });
    }

    // Find the specific color entry
    const colorEntry = product.color.find(entry => entry.color === color);

    if (!colorEntry) {
      return NextResponse.json({ error: "Color not available" }, { status: 404 });
    }

    return NextResponse.json({ qty: colorEntry.qty }, { status: 200 });

  } catch (error) {
    console.error("Error fetching product by ID and color:", error);
    return NextResponse.json({ error: "Failed to fetch quantity" }, { status: 500 });
  }
}


