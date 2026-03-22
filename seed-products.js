const mongoose = require("mongoose");
const Product = require("./src/models/Product");

// MongoDB connection
async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.log("❌ MongoDB connection failed:", error.message);
    console.log("💡 For local development, you can:");
    console.log("   1. Install MongoDB: https://www.mongodb.com/try/download/community");
    console.log("   2. Or use MongoDB Atlas (cloud): https://www.mongodb.com/atlas");
    console.log("   3. Update the connection string in server.js and this script");
    process.exit(1);
  }
}

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life."
  },
  {
    name: "Smart Watch Series X",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Advanced smartwatch with health monitoring, GPS, and water resistance."
  },
  {
    name: "Gaming Mechanical Keyboard",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400",
    description: "RGB backlit mechanical keyboard with customizable keys and fast response."
  },
  {
    name: "4K Ultra HD Monitor",
    price: 399.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
    description: "27-inch 4K monitor with HDR support and 144Hz refresh rate."
  },
  {
    name: "Wireless Charging Pad",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices."
  },
  {
    name: "Portable SSD Drive",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400",
    description: "1TB portable SSD with USB-C connection and up to 1050MB/s transfer speed."
  },
  {
    name: "Ergonomic Office Chair",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
    description: "Adjustable ergonomic chair with lumbar support and breathable mesh."
  },
  {
    name: "Smart Home Hub",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    description: "Voice-controlled smart home hub compatible with all major platforms."
  }
];

async function seedProducts() {
  try {
    // Connect to MongoDB
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log("🗑️  Cleared existing products");

    // Insert sample products
    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully added ${insertedProducts.length} products`);

    // Display added products
    console.log("\n📦 Added Products:");
    insertedProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });

  } catch (error) {
    console.error("❌ Error seeding products:", error.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Database connection closed");
  }
}

// Run the seed function
seedProducts();