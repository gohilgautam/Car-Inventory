import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Animated Background */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(to right, #ef4444 1px, transparent 1px),
                                           linear-gradient(to bottom, #ef4444 1px, transparent 1px)`,
                        backgroundSize: '40px 40px',
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-900/20 border border-red-500/20 rounded-full mb-6">
                            <MessageSquare className="w-4 h-4 text-red-500" />
                            <span className="text-red-400 text-sm font-medium">24/7 Support</span>
                        </div>
                        <h1 className="text-5xl font-extrabold text-white mb-6 leading-tight">
                            Let's Discuss Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-white">Requirements</span>
                        </h1>
                        <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                            Our team of automotive experts is ready to help you optimize your inventory management. Reach out for a personalized consultation.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: <Mail className="w-5 h-5" />, text: "support@redlinegarage.com", label: "Email Us" },
                                { icon: <Phone className="w-5 h-5" />, text: "+1 (555) 123-4567", label: "Call Us" },
                                { icon: <MapPin className="w-5 h-5" />, text: "123 Motor City Blvd, Detroit, MI", label: "Visit Us" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 bg-gray-900/50 p-4 rounded-2xl border border-gray-800 hover:border-red-500/30 transition-colors">
                                    <div className="p-3 bg-red-600/10 text-red-500 rounded-xl">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="text-gray-500 text-xs font-medium uppercase tracking-wider">{item.label}</p>
                                        <p className="text-white font-semibold">{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-gray-900/80 backdrop-blur-xl p-8 rounded-3xl border border-gray-800 shadow-2xl"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-red-500/50 focus:border-red-500 outline-none transition-all placeholder-gray-600" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-red-500/50 focus:border-red-500 outline-none transition-all placeholder-gray-600" placeholder="Doe" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                                <input type="email" className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-red-500/50 focus:border-red-500 outline-none transition-all placeholder-gray-600" placeholder="john@example.com" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                                <textarea rows={4} className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-red-500/50 focus:border-red-500 outline-none transition-all placeholder-gray-600" placeholder="How can we help you?"></textarea>
                            </div>

                            <button type="submit" className="w-full py-4 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-red-600/20 hover:from-red-500 hover:to-red-700 transition-all flex items-center justify-center gap-2 group">
                                Send Message
                                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
