import React from "react";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import pokakfooter from './assets/pokakfooter.png';
  

function Footer() {
  return (
    <footer className="bg-[#2EB75E] text-white py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between">
        {/* Left Section: Logo + Socials */}
        <div>
          <div className="flex items-center mb-6">
           
            <div>
            
              <img src={pokakfooter} alt="" className="w-40" />
            </div>
          </div>

          {/* Social Media Icons */}
          <div className="flex space-x-4 mb-6">
            <a href="#" aria-label="Instagram">
              <Instagram className="w-5 h-5 hover:scale-110 transition-transform" />
            </a>
            <a href="#" aria-label="Facebook">
              <Facebook className="w-5 h-5 hover:scale-110 transition-transform" />
            </a>
            <a href="#" aria-label="X (Twitter)">
              <Twitter className="w-5 h-5 hover:scale-110 transition-transform" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5 hover:scale-110 transition-transform" />
            </a>
          </div>

          <p className="text-xs text-white/90">
            © 2025 Pokak Technologies Pvt Ltd
          </p>
        </div>

        {/* Right Section: Links */}
        <div className="grid grid-cols-2 gap-10 mt-8 md:mt-0">
          <div>
            <h3 className="text-sm font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Home</a></li>
              <li><a href="#" className="hover:underline">Orders</a></li>
              <li><a href="#" className="hover:underline">Track Order</a></li>
              <li><a href="#" className="hover:underline">Offers</a></li>
              <li><a href="#" className="hover:underline">Cart</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Customer Care</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Help Center</a></li>
              <li><a href="#" className="hover:underline">FAQ</a></li>
              <li><a href="#" className="hover:underline">Contact Support</a></li>
              <li><a href="#" className="hover:underline">Cancellation & Refund Policies</a></li>
              <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
              <li><a href="#" className="hover:underline">Privacy & Policies</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
