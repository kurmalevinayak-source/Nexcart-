const fs = require('fs');
const path = require('path');

// Sample products data
const sampleProducts = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life."
  },
  {
    id: 2,
    name: "Smartphone Case",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400",
    description: "Protective case with wireless charging support and card holder."
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400",
    description: "RGB backlit mechanical keyboard with blue switches and wrist rest."
  },
  {
    id: 4,
    name: "4K Webcam",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400",
    description: "Ultra HD webcam with auto-focus and built-in microphone."
  },
  {
    id: 5,
    name: "Portable Power Bank",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1609594040204-63f9d27a1733?w=400",
    description: "20000mAh power bank with fast charging and multiple USB ports."
  },
  {
    id: 6,
    name: "Gaming Mouse",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
    description: "Ergonomic gaming mouse with 16000 DPI and RGB lighting."
  },
  {
    id: 7,
    name: "27-inch 4K Monitor",
    price: 399.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
    description: "27-inch 4K monitor with HDR support and 144Hz refresh rate."
  },
  {
    id: 8,
    name: "Wireless Charging Pad",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices."
  }
];

// Create data directory if it doesn't exist
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Write products to JSON file
const filePath = path.join(dataDir, 'products.json');
fs.writeFileSync(filePath, JSON.stringify(sampleProducts, null, 2));

console.log('✅ Successfully created sample products in data/products.json');
console.log(`📦 Added ${sampleProducts.length} products:`);
sampleProducts.forEach((product, index) => {
  console.log(`${index + 1}. ${product.name} - $${product.price}`);
});
console.log('\n💡 To use these products in your app, update your products component to read from this JSON file.');