import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;

function findSystemMongod() {
  if (process.env.MONGOMS_SYSTEM_BINARY && fs.existsSync(process.env.MONGOMS_SYSTEM_BINARY)) {
    return process.env.MONGOMS_SYSTEM_BINARY;
  }

  // Use a locally installed signed mongod.exe on Windows when available
  // (avoids Application Control blocking downloaded cache binaries).
  if (process.platform === "win32") {
    const mongoRoot = "C:\\Program Files\\MongoDB\\Server";
    if (fs.existsSync(mongoRoot)) {
      const versions = fs.readdirSync(mongoRoot).sort().reverse();
      for (const ver of versions) {
        const candidate = path.join(mongoRoot, ver, "bin", "mongod.exe");
        if (fs.existsSync(candidate)) {
          return candidate;
        }
      }
    }
  }

  return undefined;
}

// Connect to isolated in-memory MongoDB test database
export const connectTestDB = async () => {
  const systemBinary = findSystemMongod();
  const options = systemBinary ? { binary: { systemBinary } } : {};

  mongoServer = await MongoMemoryServer.create(options);
  const mongoURI = mongoServer.getUri();

  await mongoose.connect(mongoURI);
  console.log("Test database connected");
};

// Clear test data before each test
export const clearTestDB = async () => {
  if (mongoose.connection.readyState === 1) {
    const collections = mongoose.connection.collections;
    for (const key of Object.keys(collections)) {
      await collections[key].deleteMany({});
    }
  }
};

// Disconnect and stop in-memory MongoDB after all tests
export const closeTestDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (mongoServer) {
    await mongoServer.stop();
    mongoServer = undefined;
  }
  console.log("Test database disconnected");
};
