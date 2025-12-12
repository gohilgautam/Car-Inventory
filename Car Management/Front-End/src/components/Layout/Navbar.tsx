import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Car, Menu, X, Sparkles, Zap, Bell, User, Search, Plus, LogOut, Settings, Home, Layers, Mail, Shield, Crown, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const links = [
        { name: 'Dashboard', path: '/', icon: <Home className="w-4 h-4" /> },
        { name: 'Showroom', path: '/view-cars', icon: <Car className="w-4 h-4" /> },
        { name: 'Services', path: '/services', icon: <Layers className="w-4 h-4" /> },
        { name: 'Contact', path: '/contact', icon: <Mail className="w-4 h-4" /> },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path: string) => location.pathname === path;

    const notifications = [
        { id: 1, text: 'New vehicle added to inventory', time: '2 min ago', read: false },
        { id: 2, text: 'System update completed successfully', time: '1 hour ago', read: true },
        { id: 3, text: 'Weekly sales report is ready', time: '3 hours ago', read: true },
    ];

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className={`fixed w-full z-50 transition-all duration-300 ${scrolled 
                    ? 'bg-gradient-to-b from-black/90 via-gray-900/90 to-black/80 backdrop-blur-xl shadow-2xl shadow-red-900/10 border-b border-red-800/30' 
                    : 'bg-gradient-to-b from-black/80 via-gray-900/70 to-transparent backdrop-blur-lg border-b border-gray-800/50'
                }`}
            >
                {/* Animated top gradient */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-red-500 to-transparent opacity-50" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20 items-center">
                        {/* Logo with animation */}
                        <Link to="/" className="flex items-center gap-3 group">
                            <motion.div
                                whileHover={{ rotate: 360, scale: 1.1 }}
                                transition={{ duration: 0.5 }}
                                className="relative p-2.5 bg-gradient-to-br from-red-600 via-red-700 to-black rounded-xl shadow-lg shadow-red-900/30 border border-red-800/50"
                            >
                                <Car className="w-6 h-6 text-white" />
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="absolute -inset-1 border border-red-500/30 rounded-xl blur-sm"
                                />
                            </motion.div>
                            <div>
                                <motion.span 
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="text-2xl font-bold bg-gradient-to-r from-white via-red-100 to-red-200 bg-clip-text text-transparent"
                                >
                                    Redline<span className="text-red-400">Garage</span>
                                </motion.span>
                                <div className="flex items-center gap-2">
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="w-1.5 h-1.5 bg-green-500 rounded-full"
                                    />
                                    <span className="text-xs text-gray-400">Premium Inventory System</span>
                                </div>
                            </div>
                        </Link>

                        {/* Desktop Navigation with enhanced styling */}
                        <div className="hidden lg:flex items-center gap-1">
                            {links.map((link, index) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Link
                                        to={link.path}
                                        className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 group ${isActive(link.path)
                                            ? 'text-white'
                                            : 'text-gray-400 hover:text-white'
                                            }`}
                                    >
                                        {isActive(link.path) && (
                                            <>
                                                <motion.span
                                                    layoutId="activeTab"
                                                    className="absolute inset-0 bg-gradient-to-r from-red-600/30 to-red-900/20 rounded-xl border border-red-800/50 shadow-[0_0_20px_rgba(220,38,38,0.4)]"
                                                />
                                                <motion.div
                                                    layoutId="activeIcon"
                                                    className="relative z-10 p-1.5 bg-gradient-to-br from-red-600 to-red-800 rounded-lg"
                                                >
                                                    {link.icon}
                                                </motion.div>
                                            </>
                                        )}
                                        {!isActive(link.path) && (
                                            <div className="relative z-10 p-1.5 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-lg group-hover:border-red-800/50 transition-all">
                                                {link.icon}
                                            </div>
                                        )}
                                        <span className="relative z-10">{link.name}</span>
                                        {isActive(link.path) && (
                                            <motion.div
                                                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-red-500 to-red-600 rounded-full"
                                                layoutId="underline"
                                            />
                                        )}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {/* Right side actions */}
                        <div className="hidden lg:flex items-center gap-3">
                            {/* Quick Add Button */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/add-car')}
                                className="px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-red-600/30 transition-all flex items-center gap-2"
                            >
                                <Plus className="w-4 h-4" />
                                Add Vehicle
                            </motion.button>

                            {/* Notifications */}
                            <div className="relative">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setShowNotifications(!showNotifications)}
                                    className="relative p-2.5 bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 rounded-xl text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                                >
                                    <Bell className="w-5 h-5" />
                                    {unreadCount > 0 && (
                                        <motion.span
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center"
                                        >
                                            {unreadCount}
                                        </motion.span>
                                    )}
                                </motion.button>

                                {/* Notifications Dropdown */}
                                <AnimatePresence>
                                    {showNotifications && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute right-0 mt-2 w-80 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl shadow-2xl overflow-hidden"
                                        >
                                            <div className="p-4 border-b border-gray-800">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="font-bold text-white">Notifications</h3>
                                                    <span className="text-xs text-red-400">{unreadCount} new</span>
                                                </div>
                                            </div>
                                            <div className="max-h-80 overflow-y-auto">
                                                {notifications.map((notification) => (
                                                    <div
                                                        key={notification.id}
                                                        className={`p-4 border-b border-gray-800/50 hover:bg-gray-900/50 transition-all ${!notification.read ? 'bg-red-900/10' : ''}`}
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            {!notification.read && (
                                                                <div className="w-2 h-2 mt-1.5 bg-red-500 rounded-full" />
                                                            )}
                                                            <div className="flex-1">
                                                                <p className="text-sm text-white">{notification.text}</p>
                                                                <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="p-3 bg-gradient-to-r from-gray-900 to-black border-t border-gray-800">
                                                <button className="w-full text-sm text-gray-400 hover:text-white transition-colors text-center py-2">
                                                    View all notifications
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Profile */}
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="p-2.5 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl cursor-pointer hover:border-gray-700 transition-all"
                            >
                                <User className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                            </motion.div>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="lg:hidden flex items-center gap-3">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => navigate('/add-car')}
                                className="p-2.5 bg-gradient-to-r from-red-600 to-red-800 rounded-xl text-white"
                            >
                                <Plus className="w-5 h-5" />
                            </motion.button>
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="p-2.5 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl text-gray-300 hover:text-white transition-colors"
                            >
                                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Enhanced Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 z-50 h-full w-80 bg-gradient-to-b from-gray-900 via-black to-gray-900 border-l border-gray-800 shadow-2xl"
                        >
                            {/* Mobile Menu Header */}
                            <div className="p-6 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-black">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-gradient-to-br from-red-600 to-red-800 rounded-xl">
                                            <Car className="w-5 h-5 text-white" />
                                        </div>
                                        <span className="text-lg font-bold text-white">Menu</span>
                                    </div>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="p-2 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-lg text-gray-400 hover:text-white"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                                
                                {/* Quick Stats */}
                                <div className="grid grid-cols-2 gap-3 mb-6">
                                    <div className="bg-gradient-to-br from-red-900/20 to-black/20 p-3 rounded-xl border border-red-800/30">
                                        <div className="text-xs text-gray-400">Online</div>
                                        <div className="text-white font-bold">24/7</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-gray-900/50 to-black/50 p-3 rounded-xl border border-gray-800">
                                        <div className="text-xs text-gray-400">Version</div>
                                        <div className="text-white font-bold">v2.0.1</div>
                                    </div>
                                </div>
                            </div>

                            {/* Mobile Navigation Links */}
                            <div className="p-6 space-y-2">
                                {links.map((link) => (
                                    <motion.div
                                        key={link.path}
                                        whileHover={{ x: 5 }}
                                    >
                                        <Link
                                            to={link.path}
                                            onClick={() => setIsOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive(link.path)
                                                ? 'bg-gradient-to-r from-red-900/30 to-black/30 text-white border border-red-800/50'
                                                : 'text-gray-400 hover:text-white hover:bg-gray-900/50 border border-transparent'
                                                }`}
                                        >
                                            <div className={`p-2 rounded-lg ${isActive(link.path) 
                                                ? 'bg-gradient-to-br from-red-600 to-red-800' 
                                                : 'bg-gradient-to-br from-gray-900 to-black'
                                            }`}>
                                                {link.icon}
                                            </div>
                                            <span className="font-medium">{link.name}</span>
                                            {isActive(link.path) && (
                                                <motion.div
                                                    layoutId="mobileActive"
                                                    className="ml-auto w-2 h-2 bg-red-500 rounded-full"
                                                />
                                            )}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Mobile Actions */}
                            <div className="p-6 border-t border-gray-800 space-y-4">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => navigate('/add-car')}
                                    className="w-full py-3.5 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-red-600/30 transition-all flex items-center justify-center gap-2"
                                >
                                    <Plus className="w-5 h-5" />
                                    Add New Vehicle
                                </motion.button>
                                
                                <div className="grid grid-cols-2 gap-3">
                                    <button className="p-3 bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 rounded-xl text-gray-400 hover:text-white transition-all flex items-center justify-center gap-2">
                                        <Settings className="w-4 h-4" />
                                        <span className="text-sm">Settings</span>
                                    </button>
                                    <button className="p-3 bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 rounded-xl text-gray-400 hover:text-white transition-all flex items-center justify-center gap-2">
                                        <LogOut className="w-4 h-4" />
                                        <span className="text-sm">Logout</span>
                                    </button>
                                </div>
                            </div>

                            {/* Mobile Footer */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-800 bg-gradient-to-r from-gray-900 to-black">
                                <div className="flex items-center justify-between">
                                    <div className="text-xs text-gray-500">Redline Garage</div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-xs text-green-400">Online</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;