// initialize database
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/test";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});

  const updatedData = initData.sampleListings.map((obj) => ({
    ...obj,
    owner: new mongoose.Types.ObjectId("699dc1f71c55f78c2d65cd3a"),
  }));

  await Listing.insertMany(updatedData);
  console.log("data was initialized");
};

initDB();