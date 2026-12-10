import mongoose from "mongoose";

// Cache the connection across hot reloads and serverless invocations.
const g = globalThis as unknown as { _mongoose?: Promise<typeof mongoose> };

export function connectDb(uri = process.env.MONGODB_URI): Promise<typeof mongoose> {
  if (!uri) throw new Error("MONGODB_URI is not set");
  g._mongoose ??= mongoose.connect(uri, { bufferCommands: false, maxPoolSize: 10 }).catch((e) => {
    g._mongoose = undefined; // allow a retry on the next request
    throw e;
  });
  return g._mongoose;
}
