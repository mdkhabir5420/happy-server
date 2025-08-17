const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB URI
const uri =
  "mongodb+srv://happy_account:2xMXPNsXxo3PUDVE@cluster0.b5ecy6m.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Client তৈরি
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// Run function
async function run() {
  try {
    await client.connect();
    console.log("✅ MongoDB Connected Successfully");

    const db = client.db("warishDB"); // ডাটাবেজ নাম
    const warishCollection = db.collection("submitWarish"); // কালেকশন নাম

    // 👉 ফর্ম সাবমিশন (Insert One)
    app.post("/submitWarish", async (req, res) => {
      try {
        const data = req.body;
        const result = await warishCollection.insertOne(data);
        res.status(201).json({ message: "ডাটা সেভ হয়েছে ✅", insertedId: result.insertedId });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "সেভ করতে সমস্যা হয়েছে ❌" });
      }
    });

    // 👉 সব ডাটা ফেচ
    app.get("/allWarish", async (req, res) => {
      try {
        const allData = await warishCollection.find().toArray();
        res.json(allData);
      } catch (err) {
        res.status(500).json({ message: "ডাটা আনতে সমস্যা হয়েছে ❌" });
      }
    });

    // Root API
    app.get("/", (req, res) => {
      res.send("✅ Warish API is running with MongoDB Native Driver...");
    });

    // Listen
    app.listen(port, () => {
      console.log(`🚀 Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("MongoDB Connection Failed ❌", error);
  }
}

run().catch(console.dir);
