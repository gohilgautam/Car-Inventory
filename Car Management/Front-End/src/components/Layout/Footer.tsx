import React from 'react';
import { Car, Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black text-white border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="p-1.5 bg-gradient-to-tr from-red-600 to-black rounded-lg border border-red-900/50">
                                <Car className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-lg font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Redline<span className="text-red-500">Garage</span></span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Premium inventory management for the modern automotive showroom. Experience the difference.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="/" className="hover:text-red-500 transition-colors">Home</a></li>
                            <li><a href="/view-cars" className="hover:text-red-500 transition-colors">Inventory</a></li>
                            <li><a href="/add-car" className="hover:text-red-500 transition-colors">Add Vehicle</a></li>
                            <li><a href="/services" className="hover:text-red-500 transition-colors">Services</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Support</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="/contact" className="hover:text-red-500 transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-red-500 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-red-500 transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-gray-900 rounded-full text-gray-400 hover:text-white hover:bg-blue-600 transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-900 rounded-full text-gray-400 hover:text-white hover:bg-pink-600 transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-900 rounded-full text-gray-400 hover:text-white hover:bg-sky-500 transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">
                        © 2024 Redline Garage. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> System Online</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
