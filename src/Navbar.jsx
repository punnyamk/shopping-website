import React from 'react';
import ai from './assets/ai.png';
import cart1 from './assets/cart1.png';
import location from './assets/location.png';
import offers from './assets/offers.png';
import profile from './assets/profile.png';
import pokak from './assets/pokak.png';



function Navbar() {
  return (
    <div className="bg-[#fcf8f8] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 w-30">
            {/* The actual logo would be an <img /> tag or similar, 
               but here we recreate the text and color */}
            <img src={pokak} alt="" />
            
          </div>

          {/* Search Bar and Location */}
          <div className="flex items-center space-x-4 flex-grow max-w-xl ml-8">
            <div className="flex items-center space-x-2 text-gray-600">
                <img src={location} alt=""  className="h-6 w-6"/>
              
              <span className="text-base font-medium">Location</span>
            </div>
            
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Search for 'Ice Cream'"
                className="w-full py-3 px-4 text-gray-700 bg-gray-200 rounded-[28px] focus:outline-none focus:ring-2 focus:ring-[#38a846] transition duration-150 ease-in-out"
              />
            </div>
          </div>

          {/* Icons/Menu */}
          <div className="flex items-center space-x-6 text-gray-700 ml-8">
            
            {/* All/Refresh */}
            <div className="flex flex-col items-center cursor-pointer hover:text-[#38a846]">
             
              <img src={ai} alt="" className="h-6 w-6 text-green-500"/>
              <span className="text-xs">All</span>
            </div>

            {/* Offers (Not visible, but often beside All) - Added for common structure */}
            <div className="flex flex-col items-center cursor-pointer hover:text-[#38a846]">
              
              <img src={offers} alt="" className="h-6 w-6"/>
              <span className="text-xs">Offers</span>
            </div>

            {/* Cart */}
            <div className="flex flex-col items-center cursor-pointer relative hover:text-[#38a846]">
              
              <img src={cart1} alt="" className="h-6 w-6" />
              <span className="absolute top-0 right-[-8px] bg-red-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                1
              </span>
              <span className="text-xs mt-1">Cart</span>
            </div>

            {/* Profile */}
            <div className="flex flex-col items-center cursor-pointer hover:text-[#38a846]">
              
              <img src={profile} alt="" className="h-6 w-6" />
              <span className="text-xs">Profile</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;