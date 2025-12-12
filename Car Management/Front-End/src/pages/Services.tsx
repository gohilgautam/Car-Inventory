import React from 'react';
import { Settings, BarChart3, Users, Globe, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Services() {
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
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                        Premium Dealer <span className="text-red-500">Services</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Comprehensive solutions tailored for high-end automotive businesses.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        {
                            icon: <Settings className="w-10 h-10 text-red-500" />,
                            title: 'Fleet Management',
                            desc: 'Complete control over your vehicle inventory with real-time status updates and tracking.',
                            bg: 'from-gray-900 to-black'
                        },
                        {
                            icon: <BarChart3 className="w-10 h-10 text-white" />,
                            title: 'Sales Analytics',
                            desc: 'Deep insights into your sales performance with predictive modeling and trend analysis.',
                            bg: 'from-gray-900 to-black'
                        },
                        {
                            icon: <Users className="w-10 h-10 text-red-700" />,
                            title: 'Customer CRM',
                            desc: 'Integrated customer relationship management to boost retention and satisfaction.',
                            bg: 'from-gray-900 to-black'
                        },
                        {
                            icon: <Globe className="w-10 h-10 text-gray-400" />,
                            title: 'Global Reach',
                            desc: 'Tools to syndicate your inventory across multiple marketplaces worldwide.',
                            bg: 'from-gray-900 to-black'
                        }
                    ].map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className={`p-8 rounded-3xl bg-gradient-to-br ${service.bg} border border-gray-800 hover:border-red-500/30 shadow-xl group`}
                        >
                            <div className="w-16 h-16 bg-gray-800/50 rounded-2xl flex items-center justify-center mb-6 border border-gray-700 group-hover:bg-red-900/20 group-hover:border-red-500/20 transition-all">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                {service.desc}
                            </p>
                            <button className="flex items-center text-red-500 font-semibold group-hover:text-red-400 transition-colors">
                                Learn more <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
