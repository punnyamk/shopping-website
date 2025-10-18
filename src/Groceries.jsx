import React from "react";

// ✅ Import local assets
import img1 from "./assets/img1.png";
import img2 from "./assets/img2.png";
import img3 from "./assets/img3.png";
import img4 from "./assets/img4.png";
import img5 from "./assets/img5.png";
import img6 from "./assets/img6.png";
import img7 from "./assets/img7.png";
import img8 from "./assets/img8.png";
import img9 from "./assets/img9.png";
import img10 from "./assets/img10.png";
import img11 from "./assets/img11.png";
import img12 from "./assets/img12.png";
import img13 from "./assets/img13.png";
import img14 from "./assets/img14.png";
import img15 from "./assets/img15.png";
import img16 from "./assets/img16.png";


// --- 🧩 Reusable Category Card ---
const CategoryCard = ({ image, title }) => (
  <div className="flex flex-col items-center justify-center w-25 h-28 bg-[#E9F4F3] rounded-xl shadow-sm hover:shadow-md transition cursor-pointer">
        <p className="text-sm font-medium text-gray-700 text-center">{title}</p>
    <img
      src={image}
      alt={title}
      className="w-14 h-14 object-contain mb-2"
    />

  </div>
);


// --- 📦 Category Section ---
const CategorySection = ({ title, categories }) => (
  <section className="mb-10">
    <h2 className="text-lg font-semibold text-gray-800 mb-4">{title}</h2>

    {/* First Row */}
    <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4 mb-6">
      {categories.slice(0, 10).map((item, i) => (
        <CategoryCard key={i} {...item} />
      ))}
    </div>

    {/* Second Row */}
    <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4">
      {categories.slice(10, 20).map((item, i) => (
        <CategoryCard key={i + 10} {...item} />
      ))}
    </div>
  </section>
);


// --- 🥦 Main Component ---
function Groceries() {
  const commonCategories = [
    { title: "Fresh   Produce", image: img1 },
    { title: "Dairy & Eggs", image: img2 },
    { title: "Meat & Seafood", image: img3 },
    { title: "Frozen Foods", image: img4 },
    { title: "Pantry Staples", image: img5 },
    { title: "Snacks & Sweets", image: img6 },
    { title: "Beverages", image: img7 },
    { title: "Breakfast Foods", image: img8 },
    { title: "Small Appliances", image: img9 },
    { title: "Food Storage", image: img10 },
    { title: "Cookware", image: img11 },
    { title: "Cutlery", image: img12 },
    { title: "Tableware", image: img13 },
    { title: "Kitchen Tools", image: img14 },
    { title: "Cleaning Supplies", image: img15 },
    { title: "Specialty Items", image: img16 },
  ];

  return (
    <div className="min-h-screen bg-[#F5F9F9] px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <CategorySection title="Groceries & Kitchen" categories={commonCategories} />
        <CategorySection title="Baby & Kids" categories={commonCategories} />
      </div>
    </div>
  );
}

export default Groceries;
