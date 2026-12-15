import clientPromise from '../../../lib/mongodb';
import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';

// Stock is lowered only by /api/sendOrder, on the server, when an order is
// saved (one stock shared with the SCENTO ONE sales portal). There is no
// public endpoint to change it.

export async function GET(request, { params }) {
  // Expecting params.id like "productId,color,size"
  const [id, color, size] = params.id.split(','); 

  try {
    const client = await clientPromise;
    const db = client.db("test");
    const collection = db.collection("Product");

    // Find the product by _id only, get the color array
    const product = await collection.findOne(
      { _id: new ObjectId(id) },
      { projection: { color: 1 } }
    );

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Find the color entry
    const colorEntry = product.color.find(c => c.color === color);
    if (!colorEntry) {
      return NextResponse.json({ error: "Color not available" }, { status: 404 });
    }

    // Find the size entry inside the color's sizes array
    const sizeEntry = colorEntry.sizes.find(s => s.size === size);
    if (!sizeEntry) {
      return NextResponse.json({ error: "Size not available for this color" }, { status: 404 });
    }

    // Return the quantity for the specified color and size
    return NextResponse.json({ qty: sizeEntry.qty }, { status: 200 });

  } catch (error) {
    console.error("Error fetching color and size quantity:", error);
    return NextResponse.json({ error: "Failed to fetch quantity" }, { status: 500 });
  }
}
