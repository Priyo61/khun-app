const mongoose = require("mongoose");
const initData = require("./data");
const listings = require("../models/listings");

main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(
    "mongodb+srv://priyobrata61:E8BSBCZCrWUE1zIR@cluster0.mhbfa7n.mongodb.net/my-app"
  );
}

const initDb = async () => {
  await listings.insertMany(initData.data);
  console.log("data was init");
};
initDb();
