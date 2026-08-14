import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, description, feedback } = body;

    // Validate the input
    if (!name || !email || !description || !feedback) {
      return NextResponse.json(
        { error: 'Name, email, description, and feedback are required fields.' },
        { status: 400 }
      );
    }

    // Try to store feedback in MongoDB Atlas
    let dbSuccess = false;
    let insertedId = null;

    try {
      const client = await clientPromise;
      const db = client.db('polytwin');
      const collection = db.collection('feedbacks');

      const result = await collection.insertOne({
        name,
        email,
        description,
        feedback,
        createdAt: new Date(),
      });
      
      console.log('✅ Successfully inserted into MongoDB Atlas');
      dbSuccess = true;
    } catch (dbError) {
      console.warn('⚠️ MongoDB connection failed.');
      console.error(dbError);
    }

    if (dbSuccess) {
      console.log('✅ Sending 200 OK Response back to Frontend');
      return NextResponse.json(
        { success: true, message: 'Thank you! Your feedback has been saved to the database.' },
        { status: 200 }
      );
    } else {
      console.log('⚠️ Sending 200 Mock Response back to Frontend');
      return NextResponse.json(
        { success: true, message: 'Thank you! Your feedback has been received (Mock Demo Mode).' },
        { status: 200 }
      );
    }
  } catch (error) {
    console.error('❌ FATAL Contact API Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
