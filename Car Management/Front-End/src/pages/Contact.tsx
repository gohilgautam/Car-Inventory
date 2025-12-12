import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Users, Globe, Shield, Clock, Building2, CheckCircle2, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 relative overflow-hidden">
            {/* layered subtle background */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-black" />
                <div className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, #ef4444 1px, transparent 0)`,
                        backgroundSize: '50px 50px',
                    }}
                />
                <motion.div
                    animate={{ y: [0, -28, 0], opacity: [0.25, 0.5, 0.25] }}
                    transition={{ duration: 9, repeat: Infinity }}
                    className="absolute top-1/5 left-1/6 w-96 h-96 bg-gradient-to-r from-red-600/10 to-transparent rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ y: [20, 0, 20], opacity: [0.2, 0.45, 0.2] }}
                    transition={{ duration: 11, repeat: Infinity, delay: 2 }}
                    className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-black/20 rounded-full blur-3xl"
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                {/* Header split: large headline left, CTA cluster right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-7"
                    >
                        <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 rounded-full bg-red-900/18 border border-red-800/20">
                            <MessageCircle className="w-5 h-5 text-red-400" />
                            <span className="text-xs text-red-300 font-semibold uppercase tracking-wide">Contact Our Team</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
                            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-red-300">Touch</span>
                        </h1>

                        <p className="text-lg text-gray-400 max-w-2xl">
                            Connect with our automotive experts for personalized consultation and premium support.
                            We're here to transform your dealership experience — fast, secure and reliable.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="lg:col-span-5 flex flex-col gap-4"
                    >
                        <div className="rounded-2xl bg-gradient-to-br from-gray-900/85 to-black/85 border border-gray-800 p-4 shadow-lg">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-gradient-to-br from-red-700 to-red-900 text-white">
                                        <MessageSquare className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-400">Priority Support</div>
                                        <div className="font-semibold text-white">We usually reply within 2 hours</div>
                                    </div>
                                </div>
                                <div className="text-xs text-gray-400">24/7 • Encrypted</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-2xl bg-gradient-to-br from-gray-900/75 to-black/75 border border-gray-800 p-4 text-center">
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-black/30 border border-gray-800 mx-auto mb-3">
                                    <Users className="w-5 h-5 text-red-400" />
                                </div>
                                <div className="text-sm text-gray-400">Expert Team</div>
                                <div className="text-lg font-bold text-white">50+</div>
                            </div>
                            <div className="rounded-2xl bg-gradient-to-br from-gray-900/75 to-black/75 border border-gray-800 p-4 text-center">
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-black/30 border border-gray-800 mx-auto mb-3">
                                    <Clock className="w-5 h-5 text-red-400" />
                                </div>
                                <div className="text-sm text-gray-400">Response Time</div>
                                <div className="text-lg font-bold text-white">&lt; 2h</div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Main content: left columns with cards, right column form */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact cards (left) */}
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="space-y-6 lg:col-span-1">
                        {[
                            {
                                title: 'Email Support',
                                description: 'For general inquiries and support',
                                icon: <Mail className="w-6 h-6" />,
                                contact: 'support@redlinegarage.com',
                                buttonText: 'Send Email',
                            },
                            {
                                title: 'Phone Support',
                                description: 'Direct line for urgent matters',
                                icon: <Phone className="w-6 h-6" />,
                                contact: '+1 (555) 123-4567',
                                buttonText: 'Call Now',
                            },
                            {
                                title: 'Headquarters',
                                description: 'Visit our main office',
                                icon: <Building2 className="w-6 h-6" />,
                                contact: '123 Motor City Blvd, Detroit, MI',
                                buttonText: 'Get Directions',
                            },
                        ].map((card, i) => (
                            <div key={i} className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 hover:scale-[1.02] transition-transform">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="p-3 rounded-lg bg-black/30 border border-gray-800">{card.icon}</div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white mb-1">{card.title}</h3>
                                        <p className="text-gray-400 text-sm">{card.description}</p>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Contact</div>
                                    <div className="text-white font-semibold text-lg">{card.contact}</div>
                                </div>

                                <button className="w-full py-3 rounded-xl bg-gradient-to-r from-gray-900 to-black border border-gray-800 text-white font-medium hover:from-gray-800 hover:to-gray-900 transition-flex flex items-center justify-center gap-2">
                                    {card.buttonText} <Send className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </motion.div>

                    {/* Form (right, wider) */}
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="lg:col-span-2">
                        <div className="rounded-3xl bg-gradient-to-br from-gray-900/85 to-black/85 border border-gray-800 p-8 shadow-2xl overflow-hidden">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-1">Send Us a Message</h2>
                                    <p className="text-gray-400 text-sm">We typically respond within 2 hours</p>
                                </div>
                                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-red-900/18 border border-red-800/20">
                                    <MessageSquare className="w-5 h-5 text-red-400" />
                                    <span className="text-xs text-gray-300">Priority Support</span>
                                </div>
                            </div>

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm text-gray-300 mb-2">First Name <span className="text-red-500">*</span></label>
                                        <input type="text" placeholder="Enter your first name" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-gray-700 text-white placeholder-gray-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition" />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-300 mb-2">Last Name <span className="text-red-500">*</span></label>
                                        <input type="text" placeholder="Enter your last name" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-gray-700 text-white placeholder-gray-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm text-gray-300 mb-2">Email Address <span className="text-red-500">*</span></label>
                                        <input type="email" placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-gray-700 text-white placeholder-gray-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition" />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-300 mb-2">Phone Number</label>
                                        <input type="tel" placeholder="+1 (555) 000-0000" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-gray-700 text-white placeholder-gray-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-300 mb-2">Subject <span className="text-red-500">*</span></label>
                                    <select className="w-full px-4 py-3 rounded-xl bg-black/50 border border-gray-700 text-white outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition">
                                        <option value="">Select a subject</option>
                                        <option value="support">Technical Support</option>
                                        <option value="sales">Sales Inquiry</option>
                                        <option value="demo">Request Demo</option>
                                        <option value="partnership">Partnership</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-300 mb-2">Your Message <span className="text-red-500">*</span></label>
                                    <textarea rows={5} placeholder="Tell us about your requirements..." className="w-full px-4 py-3 rounded-xl bg-black/50 border border-gray-700 text-white placeholder-gray-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition"></textarea>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-xl bg-black/30 border border-gray-800">
                                            <Shield className="w-5 h-5 text-green-400" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-white font-medium">Secure Submission</div>
                                            <div className="text-xs text-gray-400">Your data is protected</div>
                                        </div>
                                    </div>

                                    <motion.button
                                        type="submit"
                                        className="px-8 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-800 text-white font-bold hover:shadow-xl hover:shadow-red-600/30 transition-flex flex items-center gap-3"
                                        whileHover={{ scale: 1.03 }}
                                    >
                                        <span>Send Message</span>
                                        <Send className="w-5 h-5" />
                                    </motion.button>
                                </div>
                            </form>
                        </div>

                        {/* global presence */}
                        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="mt-8">
                            <div className="text-center mb-6">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-900/50 border border-gray-800 mb-3">
                                    <Globe className="w-4 h-4 text-red-400" />
                                    <span className="text-xs text-gray-300 uppercase">Global presence</span>
                                </div>
                                <h3 className="text-2xl font-bold text-white">Serving Dealerships Worldwide</h3>
                                <p className="text-gray-400 max-w-2xl mx-auto">Support centers across multiple time zones to keep you covered.</p>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    { city: 'New York', timezone: 'EST', flag: '🇺🇸' },
                                    { city: 'London', timezone: 'GMT', flag: '🇬🇧' },
                                    { city: 'Tokyo', timezone: 'JST', flag: '🇯🇵' },
                                    { city: 'Sydney', timezone: 'AEST', flag: '🇦🇺' },
                                ].map((loc, i) => (
                                    <div key={i} className="bg-gradient-to-br from-gray-900/55 to-black/55 p-4 rounded-2xl border border-gray-800 text-center">
                                        <div className="text-3xl mb-2">{loc.flag}</div>
                                        <div className="text-white font-semibold">{loc.city}</div>
                                        <div className="text-gray-400 text-sm">{loc.timezone} timezone</div>
                                        <div className="mt-3 text-red-400 text-xs font-medium">Available Now</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
