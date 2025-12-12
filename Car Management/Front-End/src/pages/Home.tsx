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
            {/* Subtle grid & glow layers */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(to right, #ef4444 1px, transparent 1px),
                                           linear-gradient(to bottom, #ef4444 1px, transparent 1px)`,
                        backgroundSize: '40px 40px',
                    }}
                />
                <div className="absolute top-12 left-8 w-72 h-72 bg-red-600/8 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-12 right-8 w-96 h-96 bg-black/20 rounded-full blur-3xl animate-pulse" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 relative z-10">
                {/* Hero split layout */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
                >
                    <motion.div variants={itemVariants} className="lg:col-span-7">
                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-red-900/18 border border-red-500/20 text-red-300 mb-6 backdrop-blur-sm">
                            <Star className="w-4 h-4 fill-red-400" />
                            <span className="text-sm font-semibold tracking-wide uppercase">Premium Dealer Management</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                            Command Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-white">
                                Showroom Inventory
                            </span>
                        </h1>

                        <p className="text-lg text-gray-400 mb-8 max-w-2xl">
                            Experience high-performance inventory control built for modern dealerships — fast, secure, and beautifully simple.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
                            <Link
                                to="/view-cars"
                                className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-red-600 to-red-800 text-white font-semibold shadow-lg shadow-red-900/40 transform transition-all duration-250 hover:-translate-y-1"
                            >
                                <span>View Showroom</span>
                                <ChevronRight className="w-4 h-4" />
                            </Link>

                            <Link
                                to="/add-car"
                                className="flex items-center gap-3 px-6 py-3 rounded-full border border-white/10 bg-black/30 text-white font-semibold hover:backdrop-brightness-110 transition"
                            >
                                <Car className="w-4 h-4" />
                                <span>Add Vehicle</span>
                            </Link>
                        </div>

                        {/* Quick mini-controls */}
                        <div className="mt-8 flex gap-4">
                            <button
                                onClick={() => navigate('/view-cars')}
                                className="px-4 py-2 rounded-xl bg-gray-900/40 border border-gray-800 text-sm text-gray-300 hover:border-red-500/30 transition"
                            >
                                Browse Inventory
                            </button>
                            <button
                                onClick={() => navigate('/add-car')}
                                className="px-4 py-2 rounded-xl bg-transparent border border-dashed border-white/10 text-sm text-gray-300 hover:bg-white/5 transition"
                            >
                                Quick Add
                            </button>
                        </div>
                    </motion.div>

                    {/* Right visual card — a compact showroom preview */}
                    <motion.div
                        variants={itemVariants}
                        className="lg:col-span-5"
                    >
                        <div className="rounded-3xl overflow-hidden border border-gray-800/60 bg-gradient-to-b from-black/60 to-gray-900/40 p-6 shadow-2xl">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-sm text-gray-400">Showroom Preview</p>
                                    <p className="text-xl font-bold text-white">Fast Fleet — Featured</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-gray-400">Uptime</p>
                                    <p className="font-bold text-white">99.9%</p>
                                </div>
                            </div>

                            <div className="bg-gradient-to-tr from-red-800/10 to-black p-4 rounded-2xl border border-gray-800/40">
                                {/* Imagery placeholder (replace with actual preview image if you have one) */}
                                <div className="w-full h-44 rounded-xl bg-gradient-to-r from-red-900/10 via-black/20 to-black/10 border border-gray-800/30 flex items-center justify-center">
                                    <div className="text-center text-gray-500">
                                        <Car className="w-14 h-14 mx-auto mb-2" />
                                        <div className="text-sm">Featured Vehicle</div>
                                    </div>
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    <div className="p-3 rounded-lg bg-gray-900/40 border border-gray-800">
                                        <p className="text-xs text-gray-400">Model</p>
                                        <p className="text-sm font-semibold text-white">GT-X</p>
                                    </div>
                                    <div className="p-3 rounded-lg bg-gray-900/40 border border-gray-800">
                                        <p className="text-xs text-gray-400">Price</p>
                                        <p className="text-sm font-semibold text-white">₹ 2,499,000</p>
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center gap-3">
                                    <button
                                        onClick={() => navigate('/view-cars')}
                                        className="flex-1 px-3 py-2 rounded-lg bg-red-700/90 text-white font-semibold"
                                    >
                                        Explore
                                    </button>
                                    <button
                                        onClick={() => navigate('/add-car')}
                                        className="px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-white"
                                    >
                                        Add
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Stats strip: horizontal pills */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4"
                >
                    {[
                        { icon: <Trophy className="w-6 h-6" />, label: "Market Leader", value: "#1 Rated" },
                        { icon: <Users className="w-6 h-6" />, label: "Active Dealers", value: "2,000+" },
                        { icon: <Zap className="w-6 h-6" />, label: "Uptime", value: "99.9%" },
                    ].map((stat, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-black/40 to-gray-900/30 border border-gray-800/50"
                        >
                            <div className="p-3 rounded-lg bg-black/50 border border-gray-800 shadow-inner">
                                {stat.icon}
                            </div>
                            <div>
                                <p className="text-lg font-bold text-white">{stat.value}</p>
                                <p className="text-sm text-gray-400">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Features grid — icon left, content right */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
                >
                    {[
                        {
                            title: 'Real-time Tracking',
                            desc: 'Monitor your inventory count and status changes instantly as they happen.',
                            icon: <Zap className="w-6 h-6" />
                        },
                        {
                            title: 'Secure Database',
                            desc: 'Enterprise-grade security measures to protect your valuable business data.',
                            icon: <ShieldCheck className="w-6 h-6" />
                        },
                        {
                            title: 'Analytics Dashboard',
                            desc: 'Gain insights into your top performing models and sales trends.',
                            icon: <BarChart3 className="w-6 h-6" />
                        }
                    ].map((feature, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ translateY: -6 }}
                            className="p-5 rounded-2xl bg-gradient-to-br from-gray-900/60 to-black/40 border border-gray-800 hover:border-red-500/30 transition"
                        >
                            <div className="flex items-start gap-4">
                                <div className="flex-none w-14 h-14 bg-black/50 rounded-xl grid place-items-center border border-gray-800 shadow-inner">
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-1">{feature.title}</h3>
                                    <p className="text-sm text-gray-400">{feature.desc}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Home;
