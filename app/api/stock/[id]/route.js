import clientPromise from '../../../lib/mongodb'; // Adjust path as needed
import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';

// Stock is lowered only by /api/sendOrder, on the server, when an order is
// saved (one stock shared with the SCENTO ONE sales portal). There is no
// public endpoint to change it.

export async function GET(request, { params }) {
    const { id } = params;  
  
    try {
      const client = await clientPromise; // Connect to MongoDB
      const db = client.db("test"); // Replace with your database name
      const collection = db.collection("Product"); // Replace with your collection name
  
      // Fetch product by ID and ensure stock is returned as a number
      const product = await collection.findOne(
        { _id: new ObjectId(id) }, 
        { projection: { stock: 1 } } // Only fetch the stock field
      );
  
      if (!product) {
        return NextResponse.json({ error: "Product not found" }, { status: 404 });
      }
  
      // Ensure stock is converted to an integer
      const stock = parseInt(product.stock, 10);
  
      if (isNaN(stock)) {
        return NextResponse.json({ error: "Invalid stock value" }, { status: 400 });
      }
  
      return NextResponse.json({ stock });
    } catch (error) {
      console.error("Error fetching stock:", error);
      return NextResponse.json({ error: "Failed to fetch stock" }, { status: 500 });
    }
  }