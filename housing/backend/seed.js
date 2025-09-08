import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname } from "path";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const propertySchema = new mongoose.Schema({
  title: String,
  price: Number,
  location: String,
  image: String,
  description: String,
});

const Property = mongoose.model("Property", propertySchema);

const seedData = [
  {
    title: "2BHK Apartment in Noida",
    price: 2500000,
    location: "Sector 62, Noida",
    image: "https://via.placeholder.com/300",
    description: "Spacious 2BHK with parking and security."
  },
  {
    title: "Luxury Villa in Gurgaon",
    price: 7500000,
    location: "Golf Course Road, Gurgaon",
    image: "https://via.placeholder.com/300",
    description: "Premium villa with private pool and garden."
  },
  {
    title: "1BHK Flat in Delhi",
    price: 1500000,
    location: "Dwarka, Delhi",
    image: "https://via.placeholder.com/300",
    description: "Affordable flat close to metro station."
  }
];

async function seedDB() {
  await Property.deleteMany({});
  await Property.insertMany(seedData);
  console.log("✅ Database seeded");
  mongoose.connection.close();
}

seedDB();
