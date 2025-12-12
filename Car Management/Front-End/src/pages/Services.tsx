import React from 'react';
import { Settings, BarChart3, Users, Globe, ChevronRight, Zap, Shield, Cpu, Target, Award, Clock, TrendingUp, Server, Lock, Sparkles, Rocket, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Services() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 relative overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-black" />
                <div className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, #ef4444 1px, transparent 0)`,
                        backgroundSize: '50px 50px',
                    }}
                />
                <motion.div
                    animate={{
                        y: [0, -40, 0],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-gradient-to-r from-red-600/10 to-transparent rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        y: [40, 0, 40],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{ duration: 10, repeat: Infinity, delay: 2 }}
                    className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-black/20 rounded-full blur-3xl"
                />
            </div>

            <div className="relative z-10">
                {/* Header Section */}
                <div className="pt-20 pb-16">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center mb-16"
                        >
                            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-900/20 to-black/20 border border-red-800/30 rounded-xl mb-8">
                                <Sparkles className="w-5 h-5 text-red-400" />
                                <span className="text-red-300 text-sm font-semibold">PREMIUM SERVICES</span>
                            </div>
                            <h1 className="text-6xl md:text-7xl font-black text-white mb-8 leading-tight">
                                Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-red-300">Solutions</span>
                            </h1>
                            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                                Comprehensive suite of premium services designed exclusively for high-performance automotive dealerships.
                            </p>
                        </motion.div>

                        {/* Stats Banner */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20"
                        >
                            {[
                                { icon: <TrendingUp className="w-6 h-6" />, value: '40%', label: 'Revenue Growth' },
                                { icon: <Clock className="w-6 h-6" />, value: '99.9%', label: 'Uptime' },
                                { icon: <Award className="w-6 h-6" />, value: '5.0★', label: 'Rating' },
                                { icon: <Users className="w-6 h-6" />, value: '2,500+', label: 'Partners' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-gradient-to-br from-red-600/10 to-black/10 rounded-xl border border-red-800/20">
                                            {stat.icon}
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold text-white">{stat.value}</div>
                                            <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 pb-20">
                    {/* Main Services Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
                        {[
                            {
                                icon: <Settings className="w-8 h-8" />,
                                title: 'Advanced Fleet Management',
                                description: 'Complete control over your vehicle inventory with real-time tracking, status updates, and automated maintenance scheduling.',
                                features: ['Real-time GPS Tracking', 'Maintenance Automation', 'Inventory Optimization', 'Multi-location Support'],
                                color: 'from-red-600/10 via-red-800/5 to-black',
                                border: 'border-red-800/30',
                                tag: 'Most Popular',
                            },
                            {
                                icon: <BarChart3 className="w-8 h-8" />,
                                title: 'Predictive Sales Analytics',
                                description: 'AI-powered insights into sales performance with predictive modeling, market trend analysis, and revenue forecasting.',
                                features: ['AI Predictive Models', 'Market Trend Analysis', 'Revenue Forecasting', 'Competitor Insights'],
                                color: 'from-gray-900/50 to-black/50',
                                border: 'border-gray-800',
                                tag: 'AI-Powered',
                            },
                            {
                                icon: <Users className="w-8 h-8" />,
                                title: 'Enterprise Customer CRM',
                                description: 'Integrated customer relationship management system designed to boost retention, satisfaction, and lifetime value.',
                                features: ['Customer Segmentation', 'Automated Follow-ups', 'Loyalty Programs', 'Multi-channel Support'],
                                color: 'from-red-600/10 via-red-800/5 to-black',
                                border: 'border-red-800/30',
                                tag: 'High Engagement',
                            },
                            {
                                icon: <Globe className="w-8 h-8" />,
                                title: 'Global Market Expansion',
                                description: 'Tools to syndicate your inventory across multiple international marketplaces with localized pricing and marketing.',
                                features: ['Multi-platform Syndication', 'Localized Pricing', 'International Compliance', '24/7 Global Support'],
                                color: 'from-gray-900/50 to-black/50',
                                border: 'border-gray-800',
                                tag: 'Worldwide',
                            },
                        ].map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -8, scale: 1.01 }}
                                className={`relative bg-gradient-to-br ${service.color} backdrop-blur-sm rounded-3xl border ${service.border} p-8 shadow-2xl group overflow-hidden`}
                            >
                                {/* Background Pattern */}
                                <div className="absolute inset-0 opacity-[0.03]"
                                    style={{
                                        backgroundImage: `linear-gradient(45deg, #ef4444 1px, transparent 1px),
                                                         linear-gradient(-45deg, #ef4444 1px, transparent 1px)`,
                                        backgroundSize: '40px 40px',
                                    }}
                                />
                                
                                {/* Tag */}
                                <div className="absolute top-6 right-6">
                                    <span className="px-3 py-1 bg-gradient-to-r from-red-900/30 to-black/30 text-red-300 text-xs font-medium rounded-full border border-red-800/30">
                                        {service.tag}
                                    </span>
                                </div>

                                <div className="relative z-10">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-4 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl group-hover:border-red-800/50 transition-all">
                                            <div className="text-red-400">
                                                {service.icon}
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                                            <div className="flex items-center gap-2 mt-2">
                                                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                                                <span className="text-sm text-gray-400">Active Service</span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-gray-400 mb-8 leading-relaxed">
                                        {service.description}
                                    </p>

                                    <div className="mb-8">
                                        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Key Features</h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            {service.features.map((feature, i) => (
                                                <div key={i} className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                                                    <span className="text-sm text-gray-300">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-6 border-t border-gray-800/50">
                                        <motion.button 
                                            className="flex items-center text-red-400 font-semibold hover:text-red-300 transition-colors group/btn"
                                            whileHover={{ x: 5 }}
                                        >
                                            Explore Service Details
                                            <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                        </motion.button>
                                        <div className="text-right">
                                            <div className="text-xs text-gray-500">Starting from</div>
                                            <div className="text-white font-bold">Custom Pricing</div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Additional Services */}
                    <div className="mb-20">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-white mb-4">Specialized Solutions</h2>
                            <p className="text-gray-400 max-w-2xl mx-auto">Complementary services to enhance your dealership operations</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    icon: <Shield className="w-6 h-6" />,
                                    title: 'Security Suite',
                                    description: 'Enterprise-grade security for your dealership data',
                                    color: 'from-red-900/20 to-black/20',
                                },
                                {
                                    icon: <Server className="w-6 h-6" />,
                                    title: 'Cloud Hosting',
                                    description: 'Scalable infrastructure for peak performance',
                                    color: 'from-gray-900/50 to-black/50',
                                },
                                {
                                    icon: <Lock className="w-6 h-6" />,
                                    title: 'Data Protection',
                                    description: 'GDPR-compliant data management solutions',
                                    color: 'from-red-900/20 to-black/20',
                                },
                            ].map((service, i) => (
                                <div key={i} className={`bg-gradient-to-br ${service.color} backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-red-800/30 transition-all`}>
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl">
                                            {service.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold mb-1">{service.title}</h4>
                                            <p className="text-gray-400 text-sm">{service.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CTA Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="relative bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-xl rounded-3xl border border-gray-800 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600/5 via-transparent to-red-600/5" />
                        
                        <div className="relative z-10 p-12 text-center">
                            <div className="inline-flex p-4 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl mb-6">
                                <Rocket className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Dealership?</h3>
                            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                                Schedule a personalized demo and discover how our premium services can drive your business forward.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <motion.button
                                    className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-800 text-white font-bold rounded-xl hover:from-red-700 hover:to-red-900 transition-all flex items-center gap-3"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Target className="w-5 h-5" />
                                    Request Custom Demo
                                </motion.button>
                                <motion.button
                                    className="px-8 py-4 bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700 text-white font-bold rounded-xl hover:border-gray-600 hover:bg-gray-900/70 transition-all flex items-center gap-3"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Users className="w-5 h-5" />
                                    Contact Sales Team
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}