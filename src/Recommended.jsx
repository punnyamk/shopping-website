import React from "react";
import { Plus, Minus, ArrowRight, ChevronDown } from "lucide-react"; 

// --- Image Imports ---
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

import discountTag from "./assets/d.png";
import amul from "./assets/amul.png";
import md from "./assets/md.png";
import nestle from "./assets/nestle.png";
import parag from "./assets/parag.png";

import rimg1 from './assets/rimg1.png';
import rimg2 from './assets/rimg2.png';
import rimg3 from './assets/rimg3.png';
import rimg4 from './assets/rimg4.png';

// ---------------------------------------------
// Product Card Component
// ---------------------------------------------
const ProductCard = ({ title, weight, price, originalPrice, discount, image }) => {
  const [quantity, setQuantity] = React.useState(0);

  const handleIncrease = () => setQuantity((q) => q + 1);
  const handleDecrease = () => setQuantity((q) => (q > 0 ? q - 1 : 0));

  const quantityDisplay = quantity.toString().padStart(2, "0");

  return (
    <div className="relative bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-200">
      {/* Product Image */}
      <div className="relative w-full h-32 bg-gray-50 rounded-t-2xl flex items-center justify-center">
        <img src={image} alt={title} className="w-20 h-20 object-contain" />

        {/* Discount Tag */}
        <div className="absolute top-0 left-0">
          <img src={discountTag} alt="discount" className="w-7 h-10" />
          <span className="absolute top-[6px] left-[6px] text-white text-xs font-semibold pr-[3px] pt-2">
            {discount}
          </span>
        </div>

        {/* Add / Quantity Button */}
        <div className="absolute top-2 right-2">
          {quantity === 0 ? (
            <button
              onClick={handleIncrease}
              className="w-7 h-7 bg-white border border-green-500 text-green-500 rounded-full flex items-center justify-center shadow-sm hover:bg-green-50 transition"
            >
              <Plus size={16} />
            </button>
          ) : (
            <div className="flex items-center bg-white border border-green-400 rounded-full overflow-hidden shadow-sm">
              <button
                onClick={handleDecrease}
                className="px-1 py-0.5 text-green-500 hover:bg-green-50"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm font-semibold px-1 text-gray-700">
                {quantityDisplay}
              </span>
              <button
                onClick={handleIncrease}
                className="px-1 py-0.5 text-green-500 hover:bg-green-50"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Details */}
      <div className="p-2 flex flex-col justify-between">
        <p className="text-sm font-semibold text-gray-800 leading-tight line-clamp-2">
          {title}
        </p>

        <div className="flex items-end justify-between mt-2">
          <div className="flex items-center text-gray-600 text-sm">
            <span>{weight}</span>
            <ChevronDown size={14} className="ml-1 text-green-500" />
          </div>
          <div className="flex flex-col items-end">
            {originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                {originalPrice}
              </span>
            )}
            <span className="text-base font-bold text-gray-900">
              {price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------
// Brand Card Component
// ---------------------------------------------
const BrandCard = ({ name, logo }) => (
  <div className="min-w-[120px] bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center py-4 hover:shadow-md transition w-55">
    <img src={logo} alt={name} className="w-26 h-16 object-contain" />
    <p className="mt-2 text-sm font-semibold text-gray-700">{name}</p>
  </div>
);

// ---------------------------------------------
// Main Component
// ---------------------------------------------
function Recommended() {
  const recommendedProducts = [
    { title: "Amul Dark Chocolate 70% Cocoa", weight: "200g", price: "₹180", discount: "5%", image: rimg1 },
    { title: "Organic Almond Milk", weight: "1L", price: "₹280", originalPrice: "₹280", discount: "10%", image: rimg2 },
    { title: "Hybrid Tomato", weight: "500g", price: "₹25", originalPrice: "₹30", discount: "3%", image: rimg3 },
    { title: "Broccoli", weight: "1Piece", price: "₹50", originalPrice: "₹60", discount: "10%", image: rimg4 },
    { title: "Amul Dark Chocolate 70% Cocoa", weight: "200g", price: "₹180", discount: "5%", image: rimg1 },
    { title: "Organic Almond Milk", weight: "1L", price: "₹280", originalPrice: "₹280", discount: "10%", image: rimg2 },
    { title: "Hybrid Tomato", weight: "500g", price: "₹25", originalPrice: "₹30", discount: "3%", image: rimg3 },
    { title: "Broccoli", weight: "1Piece", price: "₹50", originalPrice: "₹60", discount: "10%", image: rimg4 },
  ];

  const flashSaleProducts = [
    { title: "Broccoli", weight: "1Piece", price: "₹180", originalPrice: "₹60", discount: "10%", image: rimg1 },
    { title: "Organic Almond Milk", weight: "1L", price: "₹280", originalPrice: "₹280", discount: "10%", image: rimg2 },
    { title: "Hybrid Tomato", weight: "500g", price: "₹25", originalPrice: "₹30", discount: "3%", image: rimg3 },
    { title: "Amul Dark Chocolate 70% Cocoa", weight: "200g", price: "₹180", discount: "5%", image: rimg4 },
     { title: "Broccoli", weight: "1Piece", price: "₹180", originalPrice: "₹60", discount: "10%", image: rimg1 },
    { title: "Organic Almond Milk", weight: "1L", price: "₹280", originalPrice: "₹280", discount: "10%", image: rimg2 },
    { title: "Hybrid Tomato", weight: "500g", price: "₹25", originalPrice: "₹30", discount: "3%", image: rimg3 },
    { title: "Amul Dark Chocolate 70% Cocoa", weight: "200g", price: "₹180",  discount: "5%", image: rimg4 },
    
  ];


 
  const brands = [
    { name: "Amul", logo: amul },
    { name: "Nestle", logo: nestle },
    { name: "Mother Dairy", logo: md },
    { name: "Parag", logo: parag },
    { name: "Mother Dairy", logo: md },
    { name: "Parag", logo: parag },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8F6] py-8">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        
        {/* Recommended Section */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-800">Recommended for you</h2>
            <a
              href="#"
              className="flex items-center text-green-600 hover:text-green-700 text-sm font-semibold"
            >
              See all <ArrowRight className="ml-1 w-4 h-4 bg-green-400 text-white  rounded-[10px]" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4 ">
            {recommendedProducts.map((product, i) => (
              <ProductCard key={i} {...product} />
            ))}
          </div>
        </section>

        {/* Flash Sale Section */}
        <section className="bg-green-50 rounded-2xl p-6 shadow-inner">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-orange-600">Flash Sale</h2>
            <span className="text-sm font-semibold text-red-600 bg-red-100 px-3 py-1 rounded-lg">
              02h 30m 02s
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {flashSaleProducts.map((product, i) => (
              <ProductCard key={i} {...product} />
            ))}
          </div>
        </section>

        {/* Brands Section */}
        <section className="w-300 ">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Top Brands</h2>
          <div className="flex overflow-x-auto space-x-4 pb-2 scrollbar-hide ">
            {brands.map((brand, index) => (
              <BrandCard key={index} {...brand}  />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default Recommended;
