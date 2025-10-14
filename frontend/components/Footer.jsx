"use client";

import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#0a1c2b] via-[#0a2b3b] to-black text-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-0 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-md border border-blue-500/30">
                <Image src="/logo.png" alt="Windwave Logo" fill className="object-cover" />
              </div>
              <span className="text-xl font-bold text-blue-500">Windwave Innovations</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              <span className="font-semibold text-blue-500">Industrial & Commercial Cooling Solutions</span><br />
              Sale, Service & Complete Setup<br />
              <span className="text-gray-500">Powerful, Durable & Reliable</span>
            </p>
            <div className="flex space-x-4 text-blue-500">
              <a href="#" target="_blank" className="hover:text-blue-300 transition-colors duration-200">
                <FaFacebook className="h-5 w-5" />
              </a>
              <a href="#" target="_blank" className="hover:text-blue-300 transition-colors duration-200">
                <FaInstagram className="h-5 w-5" />
              </a>
              <a href="#" target="_blank" className="hover:text-blue-300 transition-colors duration-200">
                <FaYoutube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-blue-500">Quick Links</h3>
            <ul className="space-y-2">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Products", "/products"],
                ["Contact", "/contact"]
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="hover:text-blue-300 transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-blue-500">Our Services</h3>
            <ul className="space-y-2">
              {[
                "Industrial Coolers",
                "Exhaust Fans",
                "Spare Parts",
                "Installation & Maintenance"
              ].map(item => (
                <li key={item}>
                  <a href="#services" className="hover:text-blue-300 transition-colors duration-200">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-blue-500">Contact Info</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-3">
                <FaPhone className="h-5 w-5 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">Mobile</p>
                  <a href="tel:8920341400" className="hover:text-blue-300 transition">8920341400</a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <FaEnvelope className="h-5 w-5 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <a href="mailto:info@windwave.com" className="hover:text-blue-300 transition">info@windwave.com</a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="h-5 w-5 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">Office</p>
                  <p className="hover:text-blue-300 transition block text-sm">
                    Building No.2, Near Sona Marbel, Sohna Road, Bhondsi, Gurugram-122102, Haryana
                  </p>
                  <p className="text-gray-400 text-sm mt-1">Factory: Nasopur Maunath Bhanja Mau, District Mau, UP - 225101</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {currentYear} Windwave Innovations Pvt Ltd. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 mt-2 md:mt-0">
            <Link href="#" className="hover:text-blue-300 transition-colors duration-300 relative group">
              <span>Privacy Policy</span>
              <span className="absolute bottom-0 left-0 w-0 h-px bg-blue-300 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="#" className="hover:text-blue-300 transition-colors duration-300 relative group">
              <span>Terms of Service</span>
              <span className="absolute bottom-0 left-0 w-0 h-px bg-blue-300 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="#" className="hover:text-blue-300 transition-colors duration-300 relative group">
              <span>Refund Policy</span>
              <span className="absolute bottom-0 left-0 w-0 h-px bg-blue-300 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>
        </div>

        {/* Designed by TechPotli */}
        <div className="flex flex-col items-center space-y-3 mt-6">
          <p className="text-gray-400 text-sm">Designed by</p>
          <a 
            href="https://techpotli.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-200 group"
          >
            <Image 
              src="/New_Techpotli_Logo.png" 
              alt="TechPotli" 
              width={100}
              height={32}
              className="filter brightness-0 invert opacity-90 group-hover:opacity-100 transition-all duration-200"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
