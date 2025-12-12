import React from 'react';
import { Car, Facebook, Twitter, Instagram, Mail, Shield, Zap, Globe, ArrowUpRight, Phone, MapPin, Clock, TrendingUp, Sparkles, Award, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-b from-black via-gray-900 to-black text-white border-t border-gray-800/50 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(to right, #ef4444 1px, transparent 1px),
                                           linear-gradient(to bottom, #ef4444 1px, transparent 1px)`,
                        backgroundSize: '40px 40px',
                    }}
                />
                <div className="absolute -top-32 -left-32 w-64 h-64 bg-red-600/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-black/20 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-12">
                    {/* Brand Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="col-span-1 lg:col-span-2"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                                className="p-2.5 bg-gradient-to-br from-red-600 to-red-800 rounded-xl border border-red-700/50 shadow-lg"
                            >
                                <Car className="w-6 h-6 text-white" />
                            </motion.div>
                            <div>
                                <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-red-100 to-red-200 bg-clip-text text-transparent">
                                    Redline<span className="text-red-500">Garage</span>
                                </h2>
                                <p className="text-sm text-gray-400">Premium Automotive Solutions</p>
                            </div>
                        </div>
                        
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Revolutionizing automotive inventory management with cutting-edge technology 
                            and premium solutions for modern dealerships worldwide.
                        </p>
                        
                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            {[
                                { icon: <Users className="w-4 h-4" />, label: 'Active Dealers', value: '2.5K+' },
                                { icon: <Award className="w-4 h-4" />, label: 'Satisfaction', value: '99.8%' },
                                { icon: <TrendingUp className="w-4 h-4" />, label: 'Uptime', value: '99.9%' },
                                { icon: <Globe className="w-4 h-4" />, label: 'Countries', value: '50+' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-gradient-to-br from-gray-900/50 to-black/50 p-3 rounded-xl border border-gray-800">
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className="text-red-400">{stat.icon}</div>
                                        <div className="text-sm text-gray-400">{stat.label}</div>
                                    </div>
                                    <div className="text-lg font-bold text-white">{stat.value}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Navigation Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:col-span-3 gap-8">
                        {[
                            {
                                title: 'Navigation',
                                links: [
                                    { name: 'Dashboard', href: '/', icon: <Sparkles className="w-3 h-3" /> },
                                    { name: 'View Inventory', href: '/view-cars', icon: <Car className="w-3 h-3" /> },
                                    { name: 'Add Vehicle', href: '/add-car', icon: <ArrowUpRight className="w-3 h-3" /> },
                                    { name: 'Our Services', href: '/services', icon: <Zap className="w-3 h-3" /> },
                                    { name: 'Contact Team', href: '/contact', icon: <Users className="w-3 h-3" /> },
                                ]
                            },
                            {
                                title: 'Resources',
                                links: [
                                    { name: 'Documentation', href: '#', icon: <Shield className="w-3 h-3" /> },
                                    { name: 'API Reference', href: '#', icon: <Globe className="w-3 h-3" /> },
                                    { name: 'Help Center', href: '#', icon: <Mail className="w-3 h-3" /> },
                                    { name: 'Blog & News', href: '#', icon: <ArrowUpRight className="w-3 h-3" /> },
                                    { name: 'System Status', href: '#', icon: <Clock className="w-3 h-3" /> },
                                ]
                            },
                            {
                                title: 'Contact Info',
                                items: [
                                    { icon: <Mail className="w-4 h-4" />, text: 'support@redlinegarage.com' },
                                    { icon: <Phone className="w-4 h-4" />, text: '+1 (555) 123-4567' },
                                    { icon: <MapPin className="w-4 h-4" />, text: 'Detroit, MI HQ' },
                                    { icon: <Clock className="w-4 h-4" />, text: '24/7 Support Available' },
                                ]
                            },
                        ].map((section, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                    {section.title}
                                    <div className="w-6 h-px bg-gradient-to-r from-red-600 to-transparent" />
                                </h3>
                                
                                {section.links ? (
                                    <ul className="space-y-4">
                                        {section.links.map((link, j) => (
                                            <motion.li
                                                key={j}
                                                whileHover={{ x: 5 }}
                                            >
                                                <a
                                                    href={link.href}
                                                    className="flex items-center gap-3 text-gray-400 hover:text-white transition-all group"
                                                >
                                                    <div className="p-1.5 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-lg group-hover:border-red-800/50 transition-all">
                                                        <div className="text-red-400 group-hover:text-red-300">
                                                            {link.icon}
                                                        </div>
                                                    </div>
                                                    <span className="text-sm">{link.name}</span>
                                                    <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </a>
                                            </motion.li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="space-y-4">
                                        {section.items.map((item, j) => (
                                            <div key={j} className="flex items-start gap-3 text-gray-400">
                                                <div className="p-1.5 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-lg mt-0.5">
                                                    <div className="text-red-400">{item.icon}</div>
                                                </div>
                                                <span className="text-sm">{item.text}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Social & Newsletter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Social Links */}
                        <div>
                            <h4 className="text-white font-bold mb-4">Connect With Us</h4>
                            <div className="flex gap-3">
                                {[
                                    { icon: <Facebook className="w-5 h-5" />, color: 'hover:bg-blue-600', label: 'Facebook' },
                                    { icon: <Twitter className="w-5 h-5" />, color: 'hover:bg-sky-500', label: 'Twitter' },
                                    { icon: <Instagram className="w-5 h-5" />, color: 'hover:bg-pink-600', label: 'Instagram' },
                                    { icon: <Mail className="w-5 h-5" />, color: 'hover:bg-red-600', label: 'Email' },
                                ].map((social, i) => (
                                    <motion.a
                                        key={i}
                                        href="#"
                                        whileHover={{ scale: 1.1, y: -3 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`group relative p-3 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl text-gray-400 hover:text-white transition-all ${social.color}`}
                                        aria-label={social.label}
                                    >
                                        {social.icon}
                                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                            {social.label}
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <h4 className="text-white font-bold mb-4">Stay Updated</h4>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-4 py-3 bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all"
                                />
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-800 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-red-600/30 transition-all flex items-center gap-2"
                                >
                                    <Mail className="w-4 h-4" />
                                    Subscribe
                                </motion.button>
                            </div>
                            <p className="text-gray-500 text-sm mt-3">
                                Get the latest updates, features, and industry insights.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="border-t border-gray-800/50 pt-8"
                >
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-6">
                            <div className="text-sm text-gray-500">
                                © 2024 Redline Garage. All rights reserved.
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                                <div className="w-1 h-1 bg-gray-700 rounded-full" />
                                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                                <div className="w-1 h-1 bg-gray-700 rounded-full" />
                                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-900/20 to-black/20 rounded-xl border border-green-800/30">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                <span className="text-green-400 text-sm font-medium">System Online</span>
                            </div>
                            <div className="text-sm text-gray-500 flex items-center gap-2">
                                <Shield className="w-4 h-4" />
                                <span>Secure SSL • GDPR Compliant</span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Tech Stack */}
                    <div className="mt-6 pt-6 border-t border-gray-800/30">
                        <div className="text-xs text-gray-600 text-center">
                            Built with React • TypeScript • Tailwind CSS • Powered by Redline Technology
                        </div>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;