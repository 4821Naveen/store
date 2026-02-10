
const mongoose = require('mongoose');

const MONGODB_URI = "mongodb://127.0.0.1:27017/shop"; // Assuming local as per context

async function checkSlider() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to DB");

        // We need to define schema loosely to query
        const Product = mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({}, { strict: false }));

        const count = await Product.countDocuments({ showInSlider: true });
        console.log(`Products with showInSlider: true => ${count}`);

        const products = await Product.find({ showInSlider: true }).select('name showInSlider');
        console.log("Slider Products:", products);

        await mongoose.disconnect();
    } catch (err) {
        console.error(err);
    }
}

checkSlider();
