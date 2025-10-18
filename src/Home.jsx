import React from "react";
import navimg1 from './assets/navimg1.png';
import navimg2 from './assets/navimg2.png';
import navimg3 from './assets/navimg3.png';
import navimg4 from './assets/navimg4.png';
import navimg5 from './assets/navimg5.png';
import navimg6 from './assets/navimg6.png';
import navimg7 from './assets/navimg7.png';
import navimg8 from './assets/navimg8.png';
import navimg9 from './assets/navimg9.png';
import navimg10 from './assets/navimg10.png';
import h1 from './assets/h1.png';
import h2 from './assets/h2.png';
import h3 from './assets/h3.png';
import h4 from './assets/h4.png';
import h5 from './assets/h5.png';
import h6 from './assets/h6.png';
import h9 from './assets/h9.png';
import Ellipse from './assets/Ellipse.png';
import himg from './assets/himg.jpg';
import hh from './assets/hh.png';

// --- Reusable Category Pill ---
const CategoryPill = ({ title, imageSrc }) => (
  <div className="flex flex-col items-center w-[110px] bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition cursor-pointer relative">
    <p className="text-xs font-semibold text-gray-700 text-center leading-tight">
      {title}
    </p>
    <img
      src={imageSrc}
      alt={title}
      className="w-17 h-22 object-cover"
    />
    <img src={Ellipse} alt="" className="absolute bottom-0" />
  </div>
);

// --- Reusable Feature Block ---
const FeatureBlock = ({
  title,
  subtitle,
  imageSrc,
  bgColor,
  textColor,
  subtitleColor,
  buttonColor,
}) => (
  <div
    className="relative flex flex-col justify-between p-4 rounded-xl shadow-md w-full h-[160px] overflow-hidden"
    style={{ backgroundColor: bgColor }}
  >
    <div>
      <p className={`text-[20px] font-bold ${subtitleColor}`}>{subtitle}</p>
      <h3 className={`text-sm font-semibold ${textColor}`}>{title}</h3>
    </div>
    <button
      className={`mt-2 text-xs font-semibold px-4 py-1.5 rounded-lg ${buttonColor} transition self-start`}
    >
      Order Now
    </button>
    <img
      src={imageSrc}
      alt={title}
      className="absolute right-2 bottom-2 w-27 h-37 object-contain"
    />
  </div>
);

// --- Main Home Component ---
function Home() {
  const categories = [
    { title: "Groceries & Kitchen", imageSrc: navimg1 },
    { title: "Baby & Kids", imageSrc: navimg2 },
    { title: "Personal Care & Hygiene", imageSrc: navimg3 },
    { title: "Groceries & Kitchen", imageSrc: navimg4 },
    { title: "Groceries & Kitchen", imageSrc: navimg5 },
    { title: "Groceries & Kitchen", imageSrc: navimg6 },
    { title: "Groceries & Kitchen", imageSrc: navimg7 },
    { title: "Groceries & Kitchen", imageSrc: navimg8 },
    { title: "Groceries & Kitchen", imageSrc: navimg9 },
    { title: "Groceries & Kitchen", imageSrc: navimg10 },
  ];

  return (
    <div className="min-h-screen bg-[#F3F7F6] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* --- Scrollable Categories --- */}
        <div className="flex overflow-x-auto space-x-4 pb-3 scrollbar-hide">
          {categories.map((cat, i) => (
            <CategoryPill key={i} {...cat} />
          ))}
        </div>

        {/* --- Gradient Banner --- */}
        <div className="relative w-full h-48 rounded-2xl overflow-hidden flex items-center shadow-md">
  {/* Background image */}
  <img
    src={himg}
    alt="Home Deals"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Gradient overlay */}
  <div className="absolute inset-0 [background:linear-gradient(to_right,#6D62CA_0%,#6D62CA_50%,transparent_100%)]"></div>

  {/* Text */}
  <div className="relative z-10 text-white pl-6 md:pl-10">
    <h2 className="text-lg md:text-2xl font-extrabold">Best Home Deals</h2>
    <p className="text-base md:text-xl font-semibold mt-1">40% OFF</p>
  </div>
</div>


        {/* --- Feature Blocks --- */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <FeatureBlock
            title="Fresh Vegetables"
            subtitle="Essential Focus"
            imageSrc={h1}
            bgColor="#E7F8EE"
            subtitleColor="text-green-700"
            textColor="text-gray-900"
            buttonColor="bg-green-600 text-white hover:bg-green-700"
          />
          <FeatureBlock
            title="Grocery Discounts"
            subtitle="Daily Saver"
            imageSrc={h2}
            bgColor="#fed7aa"
            subtitleColor="text-orange-400"
            textColor="text-gray-900"
            buttonColor="bg-white text-gray-500 hover:bg-gray-100"
          />
          <FeatureBlock
            title="Snacks & Beverages"
            subtitle="Must-Have"
            imageSrc={h3}
            bgColor="#FFE8E8"
            subtitleColor="text-red-500"
            textColor="text-gray-900"
            buttonColor="bg-red-500 text-white hover:bg-gray-100"
          />
          <FeatureBlock
            title="Dairy & Bakery"
            subtitle="Best Value"
            imageSrc={hh}
            bgColor="#FFF9C4"
            subtitleColor="text-yellow-500"
            textColor="text-gray-900"
            buttonColor="bg-white text-yellow-900 hover:bg-gray-100"
          />
          <FeatureBlock
            title="Chocolates"
            subtitle="Trending Now"
            imageSrc={h4}
            bgColor="#EDE9FE"
            subtitleColor="text-amber-900"
            textColor="text-gray-900"
            buttonColor="bg-[#4D0000] text-white hover:bg-gray-100"
          />
        </div>

        {/* --- Personal Grocery Assistant --- */}
        <div className="bg-[#FFF8ED] p-8 rounded-2xl shadow-md flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0 w-180 ">
          <div className="max-w-sm  ">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Your personal grocery assistant
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Find recipes, get recommendations, and shop smarter with AI.
            </p>
            <button className="px-6 py-2 bg-[#F39C12] text-white font-semibold rounded-[15px] shadow-md hover:bg-orange-600 transition">
              Try Now
            </button>
          </div>

          <div className="flex space-x-6 ">
            {[
              { title: "Recipe Suggestions", icon: h5, btn: "Browse" },
              { title: "Personalized Picks", icon: h6, btn: "View" },
              { title: "Meal Planning", icon: h9, btn: "Try Search" },
            ].map((f, i) => (
              <div
                key={i}
                className="flex flex-col items-center space-y-2 w-31 bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition"
              >
                <h4 className="font-semibold text-gray-700 text-center">
                  {f.title}
                </h4>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <img
                    src={f.icon}
                    alt={f.title}
                    className="w-[99px] h-29 object-contain"
                  />
                </div>
                <button className="text-sm px-4 py-1.5 bg-orange-100 text-orange-400 rounded-[15px] hover:bg-gray-100 transition">
                  {f.btn}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
