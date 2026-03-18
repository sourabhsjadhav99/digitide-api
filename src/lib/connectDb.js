import mongoose from 'mongoose';

export async function connectDb(mongoUri) {
  if (!mongoUri) {
    const err = new Error('MONGODB_URI is required');
    err.status = 500;
    throw err;
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri);
}

