// Script to add products via API
const products = [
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

async function addProducts() {
  for (const product of products) {
    try {
      const response = await fetch('http://localhost:3000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product)
      });

      if (response.ok) {
        const result = await response.json();
        console.log(`✅ Added: ${result.name} - $${result.price}`);
      } else {
        console.log(`❌ Failed to add: ${product.name}`);
      }
    } catch (error) {
      console.log(`❌ Error adding ${product.name}:`, error.message);
    }
  }
}

// Run if this script is executed directly
if (require.main === module) {
  addProducts();
}

module.exports = { addProducts, products };