import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, ChevronRight, ShieldCheck, Zap, BarChart3, Star, Users, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100 },
        },
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 relative overflow-hidden">
            {/* Animated Background */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(to right, #ef4444 1px, transparent 1px),
                                           linear-gradient(to bottom, #ef4444 1px, transparent 1px)`,
                        backgroundSize: '40px 40px',
                    }}
                />
                <div className="absolute top-20 left-10 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px] animate-pulse" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center max-w-4xl mx-auto"
                >
                    <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-900/20 border border-red-500/20 text-red-400 mb-8 backdrop-blur-sm">
                        <Star className="w-4 h-4 fill-red-400" />
                        <span className="text-sm font-semibold tracking-wide uppercase">Premium Dealer Management</span>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-tight tracking-tight"
                    >
                        Master Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-white">
                            Showroom Inventory
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-xl text-gray-400 mb-12 leading-relaxed max-w-2xl mx-auto"
                    >
                        Experience the next generation of automotive inventory control.
                        Sleek, fast, and built for high-performance dealerships.
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <Link
                            to="/view-cars"
                            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-full font-bold shadow-lg shadow-red-900/40 hover:shadow-red-600/50 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 group"
                        >
                            View Showroom
                            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/add-car"
                            className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-md text-white border border-white/10 rounded-full font-bold hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            <Car className="w-5 h-5" />
                            Add Vehicle
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Stats Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 border-t border-gray-800 pt-16"
                >
                    {[
                        { icon: <Trophy className="w-8 h-8 text-yellow-500" />, label: "Market Leader", value: "#1 Rated" },
                        { icon: <Users className="w-8 h-8 text-blue-500" />, label: "Active Dealers", value: "2,000+" },
                        { icon: <Zap className="w-8 h-8 text-red-500" />, label: "Uptime", value: "99.9%" },
                    ].map((stat, i) => (
                        <div key={i} className="flex items-center gap-4 bg-gray-900/40 p-6 rounded-2xl border border-gray-800/50 backdrop-blur-sm">
                            <div className="p-3 bg-gray-800/50 rounded-xl">
                                {stat.icon}
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-white">{stat.value}</p>
                                <p className="text-gray-500 text-sm">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20"
                >
                    {[
                        {
                            title: 'Real-time Tracking',
                            desc: 'Monitor your inventory count and status changes instantly as they happen.',
                            icon: <Zap className="w-8 h-8 text-red-500" />
                        },
                        {
                            title: 'Secure Database',
                            desc: 'Enterprise-grade security measures to protect your valuable business data.',
                            icon: <ShieldCheck className="w-8 h-8 text-red-500" />
                        },
                        {
                            title: 'Analytics Dashboard',
                            desc: 'Gain insights into your top performing models and sales trends.',
                            icon: <BarChart3 className="w-8 h-8 text-red-500" />
                        }
                    ].map((feature, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="p-8 rounded-3xl bg-gradient-to-br from-gray-900 via-gray-900 to-black border border-gray-800 hover:border-red-500/30 transition-all duration-300 shadow-xl"
                        >
                            <div className="w-14 h-14 bg-black/50 rounded-2xl flex items-center justify-center mb-6 border border-gray-800 shadow-inner">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Home;
