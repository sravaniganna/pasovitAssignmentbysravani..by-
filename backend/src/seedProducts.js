require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
  {
    name: "Classic White T-Shirt",
    description: "Soft cotton T-shirt perfect for everyday wear.",
    price: 499,
    imageUrl: "https://via.placeholder.com/400x400?text=White+T-Shirt",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Blue Denim Jeans",
    description: "Slim-fit jeans with stretchable denim fabric.",
    price: 1299,
    imageUrl: "https://via.placeholder.com/400x400?text=Denim+Jeans",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Red Hoodie",
    description: "Cozy hoodie to keep you warm and stylish.",
    price: 899,
    imageUrl: "https://via.placeholder.com/400x400?text=Red+Hoodie",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Black Formal Shirt",
    description: "Perfect for office wear and formal occasions.",
    price: 999,
    imageUrl: "https://via.placeholder.com/400x400?text=Formal+Shirt",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Summer Floral Dress",
    description: "Lightweight floral dress for casual outings.",
    price: 1499,
    imageUrl: "https://via.placeholder.com/400x400?text=Floral+Dress",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Black Leggings",
    description: "Comfortable stretch leggings for women.",
    price: 699,
    imageUrl: "https://via.placeholder.com/400x400?text=Leggings",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Women's Denim Jacket",
    description: "Trendy denim jacket to elevate your look.",
    price: 1799,
    imageUrl: "https://via.placeholder.com/400x400?text=Denim+Jacket",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Pink T-Shirt",
    description: "Casual pink T-shirt for women.",
    price: 549,
    imageUrl: "https://via.placeholder.com/400x400?text=Pink+T-Shirt",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Kids Graphic Tee",
    description: "Fun graphic tee for kids.",
    price: 399,
    imageUrl: "https://via.placeholder.com/400x400?text=Kids+Tee",
    category: "Kids",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Kids Joggers",
    description: "Soft joggers for active kids.",
    price: 599,
    imageUrl: "https://via.placeholder.com/400x400?text=Kids+Joggers",
    category: "Kids",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Kids Hoodie",
    description: "Warm hoodie for kids.",
    price: 749,
    imageUrl: "https://via.placeholder.com/400x400?text=Kids+Hoodie",
    category: "Kids",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Men's Checked Shirt",
    description: "Casual checked shirt for men.",
    price: 899,
    imageUrl: "https://via.placeholder.com/400x400?text=Checked+Shirt",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Men's Shorts",
    description: "Comfortable cotton shorts.",
    price: 649,
    imageUrl: "https://via.placeholder.com/400x400?text=Shorts",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Women's Skirt",
    description: "Elegant A-line skirt.",
    price: 1199,
    imageUrl: "https://via.placeholder.com/400x400?text=Skirt",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Women's Kurti",
    description: "Traditional kurti with modern design.",
    price: 999,
    imageUrl: "https://via.placeholder.com/400x400?text=Kurti",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Kids Shorts",
    description: "Casual shorts for kids.",
    price: 349,
    imageUrl: "https://via.placeholder.com/400x400?text=Kids+Shorts",
    category: "Kids",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Kids Dress",
    description: "Cute dress for girls.",
    price: 899,
    imageUrl: "https://via.placeholder.com/400x400?text=Kids+Dress",
    category: "Kids",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Men's Track Pants",
    description: "Comfortable track pants for workouts.",
    price: 799,
    imageUrl: "https://via.placeholder.com/400x400?text=Track+Pants",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Women's Cardigan",
    description: "Soft knit cardigan.",
    price: 1299,
    imageUrl: "https://via.placeholder.com/400x400?text=Cardigan",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Kids Night Suit",
    description: "Comfortable night suit for kids.",
    price: 799,
    imageUrl: "https://via.placeholder.com/400x400?text=Night+Suit",
    category: "Kids",
    sizes: ["S", "M", "L", "XL"],
  }
];

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("Products seeded successfully");
  } catch (err) {
    console.error("Seed error:", err);
  } finally {
    await mongoose.disconnect();
  }
};

seed();
