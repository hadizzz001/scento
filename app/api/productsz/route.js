import { toPublic } from '../../lib/internalCodes';
import clientPromise from '../../lib/mongodb';
import { NextResponse } from 'next/server';

export const revalidate = 10;

export async function GET(req) {
  try {
    const client = await clientPromise;
    const db = client.db('test');
    const collection = db.collection('Product');

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;

    const skip = (page - 1) * limit;

    const category = searchParams.getAll('category'); 

    // Build query to filter by category and exclude 'Pool Trays'
    const query = {};

    if (category.length > 0) {
      query.$and = [
        { category: { $in: category } },
        { category: { $ne: 'Pool Trays' } }
      ];
    } else {
      // If no category filter provided, just exclude 'Pool Trays'
      query.category = { $ne: 'Pool Trays' };
    }

    // run both queries at once instead of one after the other
    const [total, data] = await Promise.all([
      collection.countDocuments(query),
      collection.find(query).skip(skip).limit(limit).toArray(),
    ]);

    return NextResponse.json({
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      products: toPublic(data),
    });

  } catch (error) {
    console.error('Error fetching data from MongoDB:', error);
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}
