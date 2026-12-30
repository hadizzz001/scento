// app/api/sendEmail2/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { sendEmail2 } from '../sendEmail2/sendEmail2'; // adjust path if needed
import clientPromise from '../../lib/mongodb';
import { addSkus } from '../../lib/addSkus';
import { addPerTeCodes } from '../../lib/addPerTeCodes';
import { DELIVERY_FEE } from '../../lib/money';
import { isPreview } from '../../seo-launch-policy.mjs';

export async function POST(req: NextRequest) {
  if (isPreview()) return NextResponse.json({ success: true }); // only tried: no email to the office
  try {
    const data = await req.json();

    const formData = new FormData();
    formData.set("email", data.inputs.email);
    formData.set("fname", data.inputs.fname);
    formData.set("lname", data.inputs.lname);
    formData.set("phone", data.inputs.phone);
    formData.set("address", data.inputs.address);
    formData.set("country", data.inputs.country);
    formData.set("city", data.inputs.city);
    formData.set("apt", data.inputs.apt);
    // Add each item's SDI code (staff email only). If the database can't be
    // reached, the email still goes out with the SCENTO ONE codes.
    let itemsWithSku = data.items;
    try {
      const client = await clientPromise;
      itemsWithSku = await addSkus(client.db('test'), data.items);
    } catch (lookupError) {
      console.error("SDI code lookup failed:", lookupError);
      itemsWithSku = await addSkus(null, data.items);
    }
    formData.set("items", JSON.stringify(addPerTeCodes(itemsWithSku)));
    formData.set("subtotal", data.subtotal.toString());
    formData.set("delivery", DELIVERY_FEE.toString());
    formData.set("total", data.total.toString());

    await sendEmail2(formData);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email API error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
