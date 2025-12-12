import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, X, Edit, Trash2, Calendar, Tag, DollarSign, Car as CarIcon, Grid, List, Eye, ChevronRight, Sparkles, Award, TrendingUp, Zap, Shield, MoreVertical, CheckCircle, Battery, Gauge, Users, Star, Heart, Share2, ExternalLink, Maximize2, Minus, Plus, Layers, Target, Flame } from 'lucide-react';
import { getCars, removeCar } from '../services/api';
import type { Car } from '../Types/types';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function ViewCars() {
    const [cars, setCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCar, setSelectedCar] = useState<Car | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [sortBy, setSortBy] = useState<'name' | 'price' | 'year'>('name');
    const [favorites, setFavorites] = useState<Set<string>>(new Set());
    const [zoomImage, setZoomImage] = useState(false);
    const [filterCategory, setFilterCategory] = useState<string>('all');
    const navigate = useNavigate();

    const fetchCars = async () => {
        try {
            setLoading(true);
            const data = await getCars();
            setCars(data);
        } catch (error) {
            toast.error(
                <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-red-900/30 to-black/30 rounded-xl border border-red-800/50 backdrop-blur-sm">
                    <X className="w-5 h-5 text-red-400" />
                    <span>Failed to load vehicle inventory</span>
                </div>
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCars();
    }, []);

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this vehicle? This action cannot be undone.')) {
            try {
                await removeCar(id);
                toast.success(
                    <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-green-900/30 to-black/30 rounded-xl border border-green-800/50 backdrop-blur-sm">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span>Vehicle deleted successfully</span>
                    </div>
                );
                setCars(cars.filter(c => c._id !== id && c.id !== id));
                setSelectedCar(null);
            } catch (error) {
                toast.error('Failed to delete vehicle');
            }
        }
    };

    const toggleFavorite = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const newFavorites = new Set(favorites);
        if (newFavorites.has(id)) {
            newFavorites.delete(id);
            toast.success('Removed from favorites');
        } else {
            newFavorites.add(id);
            toast.success('Added to favorites');
        }
        setFavorites(newFavorites);
    };

    const filteredCars = cars
        .filter(car => {
            const matchesSearch = 
                car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                car.category.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesCategory = filterCategory === 'all' || car.category === filterCategory;
            
            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'price': return Number(b.price) - Number(a.price);
                case 'year': return Number(b.year) - Number(a.year);
                default: return a.name.localeCompare(b.name);
            }
        });

    const totalValue = filteredCars.reduce((sum, car) => sum + Number(car.price), 0);
    const averagePrice = filteredCars.length > 0 ? totalValue / filteredCars.length : 0;
    const categories = ['all', ...new Set(cars.map(car => car.category))];

    // Generate random stats for visual interest
    const generateRandomStats = (id: string) => {
        const seed = id.charCodeAt(0) + id.charCodeAt(id.length - 1);
        return {
            performance: 70 + (seed % 30),
            condition: 80 + (seed % 20),
            popularity: 60 + (seed % 40),
            demand: 50 + (seed % 50)
        };
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 relative overflow-hidden">
            {/* Animated Background Particles */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-black" />
                <div className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, #ef4444 1px, transparent 0)`,
                        backgroundSize: '50px 50px',
                    }}
                />
                
                {/* Floating gradient orbs */}
                <motion.div
                    animate={{
                        y: [0, -40, 0],
                        x: [0, 20, 0],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 12, repeat: Infinity }}
                    className="absolute top-1/3 left-1/4 w-96 h-96 bg-gradient-to-r from-red-600/10 to-transparent rounded-full blur-3xl"
                />
                
                <motion.div
                    animate={{
                        y: [40, 0, 40],
                        x: [-20, 0, -20],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{ duration: 15, repeat: Infinity, delay: 3 }}
                    className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-black/20 rounded-full blur-3xl"
                />
                
                {/* Floating particles */}
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-red-500 rounded-full"
                        initial={{
                            x: Math.random() * 100 + 'vw',
                            y: Math.random() * 100 + 'vh',
                        }}
                        animate={{
                            y: [null, '-20px', '0px'],
                            x: [null, Math.random() * 20 - 10, '0px'],
                            opacity: [0, 0.8, 0],
                        }}
                        transition={{
                            duration: 4 + Math.random() * 3,
                            repeat: Infinity,
                            delay: Math.random() * 4,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10">
                {/* Animated Header */}
                <motion.div
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    transition={{ type: "spring", stiffness: 100 }}
                    className="sticky top-0 z-50 backdrop-blur-xl bg-black/60 border-b border-gray-800/50 shadow-2xl"
                >
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    animate={{ rotate: [0, 360] }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="p-3 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl"
                                >
                                    <CarIcon className="w-6 h-6 text-white" />
                                </motion.div>
                                <div>
                                    <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                                        Premium Showroom
                                        <motion.span
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-red-900/30 to-black/30 rounded-lg text-xs text-red-300"
                                        >
                                            <Flame className="w-3 h-3" />
                                            LIVE
                                        </motion.span>
                                    </h1>
                                    <p className="text-gray-400 text-sm">Total Inventory Value: <span className="text-green-400 font-bold">₹{totalValue.toLocaleString()}</span></p>
                                </div>
                            </div>
                            <motion.button
                                onClick={() => navigate('/add-car')}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-800 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-red-600/30 transition-all flex items-center gap-2 group"
                            >
                                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                                Add New Vehicle
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                <div className="max-w-7xl mx-auto px-6 py-8">
                    {/* Interactive Stats Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
                    >
                        {[
                            { 
                                icon: <CarIcon className="w-6 h-6" />, 
                                label: 'Total Vehicles', 
                                value: filteredCars.length,
                                color: 'from-red-600/20 via-red-800/10 to-black',
                                trend: '+12%',
                            },
                            { 
                                icon: <DollarSign className="w-6 h-6" />, 
                                label: 'Average Price', 
                                value: `₹${averagePrice.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
                                color: 'from-gray-900/50 via-gray-800/30 to-black',
                                trend: '+8%',
                            },
                            { 
                                icon: <Award className="w-6 h-6" />, 
                                label: 'Top Category', 
                                value: filteredCars.length > 0 ? [...new Set(filteredCars.map(c => c.category))][0] : 'N/A',
                                color: 'from-red-600/20 via-red-800/10 to-black',
                                trend: 'Hot',
                            },
                            { 
                                icon: <TrendingUp className="w-6 h-6" />, 
                                label: 'Inventory Health', 
                                value: filteredCars.length > 10 ? 'Excellent' : 'Good',
                                color: 'from-gray-900/50 via-gray-800/30 to-black',
                                trend: '↑',
                            },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5, scale: 1.02 }}
                                className={`bg-gradient-to-br ${stat.color} backdrop-blur-sm p-5 rounded-2xl border border-gray-800 shadow-lg relative overflow-hidden group`}
                            >
                                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-red-500/5 to-transparent rounded-full -translate-y-8 translate-x-8" />
                                
                                <div className="flex items-center gap-4">
                                    <motion.div
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.5 }}
                                        className="p-3 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl group-hover:border-red-800/50 transition-all"
                                    >
                                        {stat.icon}
                                    </motion.div>
                                    <div>
                                        <div className="text-2xl font-bold text-white flex items-center gap-2">
                                            {stat.value}
                                            <span className="text-xs px-2 py-1 bg-gradient-to-r from-green-900/30 to-black/30 text-green-400 rounded-lg">
                                                {stat.trend}
                                            </span>
                                        </div>
                                        <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Enhanced Control Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 mb-8 shadow-xl"
                    >
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                            <div className="w-full lg:w-auto relative flex-1">
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        placeholder="🔍 Search vehicles by name, brand, or category..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-white outline-none transition-all backdrop-blur-sm placeholder-gray-500 shadow-inner"
                                    />
                                    {searchTerm && (
                                        <button
                                            onClick={() => setSearchTerm('')}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                                
                                {/* Category Filter Chips */}
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {categories.map((category) => (
                                        <motion.button
                                            key={category}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => setFilterCategory(category)}
                                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                                                filterCategory === category
                                                    ? 'bg-gradient-to-r from-red-600 to-red-800 text-white shadow-lg shadow-red-900/30'
                                                    : 'bg-gradient-to-r from-gray-900/50 to-black/50 text-gray-400 hover:text-white border border-gray-800'
                                            }`}
                                        >
                                            {category === 'all' ? 'All Categories' : category}
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <Filter className="w-5 h-5 text-gray-400" />
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value as any)}
                                        className="px-4 py-3 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700 text-white outline-none transition-all backdrop-blur-sm focus:border-red-600"
                                    >
                                        <option value="name" className="bg-gray-900">Sort by Name</option>
                                        <option value="price" className="bg-gray-900">Sort by Price (High to Low)</option>
                                        <option value="year" className="bg-gray-900">Sort by Year (Newest)</option>
                                    </select>
                                </div>

                                <div className="flex items-center gap-2 bg-gradient-to-r from-gray-900/50 to-black/50 p-2 rounded-xl border border-gray-800">
                                    <motion.button
                                        onClick={() => setViewMode('grid')}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        className={`p-3 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-gradient-to-r from-red-600/20 to-black/20 text-red-400' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        <Grid className="w-5 h-5" />
                                    </motion.button>
                                    <motion.button
                                        onClick={() => setViewMode('list')}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        className={`p-3 rounded-lg transition-all ${viewMode === 'list' ? 'bg-gradient-to-r from-red-600/20 to-black/20 text-red-400' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        <List className="w-5 h-5" />
                                    </motion.button>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Area */}
                    {loading ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center h-96"
                        >
                            <motion.div
                                animate={{ 
                                    rotate: 360,
                                    scale: [1, 1.1, 1]
                                }}
                                transition={{ 
                                    rotate: { repeat: Infinity, duration: 2, ease: "linear" },
                                    scale: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
                                }}
                                className="relative w-24 h-24 mb-8"
                            >
                                <div className="absolute inset-0 border-4 border-red-600/30 rounded-full" />
                                <div className="absolute inset-4 border-4 border-red-500 border-t-transparent rounded-full" />
                                <div className="absolute inset-8 border-4 border-red-400/50 border-b-transparent rounded-full" />
                                <CarIcon className="absolute inset-0 m-auto w-8 h-8 text-red-400" />
                            </motion.div>
                            <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-red-200 bg-clip-text text-transparent mb-3">
                                Loading Premium Inventory
                            </h3>
                            <p className="text-gray-400 animate-pulse">Initializing vehicle database...</p>
                        </motion.div>
                    ) : filteredCars.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-20 bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm rounded-3xl border border-gray-800 shadow-2xl"
                        >
                            <div className="relative mx-auto w-32 h-32 mb-8">
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl flex items-center justify-center">
                                    <CarIcon className="w-16 h-16 text-gray-600" />
                                </div>
                                <motion.div
                                    animate={{ 
                                        rotate: 360,
                                        opacity: [0.5, 1, 0.5]
                                    }}
                                    transition={{ 
                                        rotate: { repeat: Infinity, duration: 10, ease: "linear" },
                                        opacity: { repeat: Infinity, duration: 2 }
                                    }}
                                    className="absolute -inset-4 border-2 border-dashed border-red-800/30 rounded-3xl"
                                />
                            </div>
                            <h3 className="text-3xl font-bold text-white mb-4">Showroom Empty</h3>
                            <p className="text-gray-400 mb-8 max-w-md mx-auto">
                                No vehicles match your search criteria. Try adjusting filters or add new premium vehicles to your collection.
                            </p>
                            <motion.button
                                onClick={() => navigate('/add-car')}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-4 bg-gradient-to-r from-red-600 to-red-800 text-white font-bold rounded-xl hover:shadow-xl hover:shadow-red-600/30 transition-all flex items-center gap-3 mx-auto group"
                            >
                                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                                Add Your First Premium Vehicle
                            </motion.button>
                        </motion.div>
                    ) : viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredCars.map((car, index) => {
                                const stats = generateRandomStats(car._id || car.id!);
                                const isFavorite = favorites.has(car._id || car.id!);
                                
                                return (
                                    <motion.div
                                        key={car._id || car.id}
                                        initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        transition={{ delay: index * 0.05, type: "spring" }}
                                        whileHover={{ y: -10, scale: 1.02 }}
                                        onClick={() => setSelectedCar(car)}
                                        className="group bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm rounded-3xl border border-gray-800 overflow-hidden cursor-pointer shadow-2xl hover:shadow-red-900/30 hover:border-red-800/50 transition-all relative"
                                    >
                                        {/* Favorite Button */}
                                        <motion.button
                                            onClick={(e) => toggleFavorite(car._id || car.id!, e)}
                                            whileHover={{ scale: 1.2 }}
                                            whileTap={{ scale: 0.8 }}
                                            className="absolute top-4 left-4 z-20 p-2.5 bg-gradient-to-br from-black/70 to-black/50 backdrop-blur-sm rounded-full border border-gray-800"
                                        >
                                            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                                        </motion.button>
                                        
                                        {/* Hot Badge for expensive cars */}
                                        {Number(car.price) > 5000000 && (
                                            <div className="absolute top-4 right-4 z-20">
                                                <span className="px-3 py-1.5 bg-gradient-to-r from-red-600 to-red-800 text-white text-xs font-bold rounded-full flex items-center gap-1">
                                                    <Flame className="w-3 h-3" />
                                                    HOT
                                                </span>
                                            </div>
                                        )}

                                        {/* Image Container */}
                                        <div className="relative h-56 overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                                            {car.image ? (
                                                <motion.img
                                                    src={car.image}
                                                    alt={car.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                    whileHover={{ scale: 1.1 }}
                                                />
                                            ) : (
                                                <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-900 to-black">
                                                    <CarIcon className="w-20 h-20 text-gray-600" />
                                                </div>
                                            )}
                                            
                                            {/* Stats Overlay */}
                                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent z-20">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="px-3 py-1 bg-gradient-to-r from-red-900/30 to-black/30 backdrop-blur-sm text-red-300 text-xs font-medium rounded-full border border-red-800/30">
                                                        {car.category}
                                                    </span>
                                                    <span className="px-3 py-1 bg-gradient-to-r from-black/50 to-black/30 backdrop-blur-sm text-white text-xs font-medium rounded-full border border-gray-800">
                                                        {car.year}
                                                    </span>
                                                </div>
                                                
                                                {/* Performance Bar */}
                                                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden mb-1">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${stats.performance}%` }}
                                                        transition={{ delay: 0.5, duration: 1 }}
                                                        className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full"
                                                    />
                                                </div>
                                                <div className="text-xs text-gray-400 flex justify-between">
                                                    <span>Performance</span>
                                                    <span className="text-green-400">{stats.performance}%</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-6">
                                            <div className="mb-4">
                                                <div className="text-sm text-red-400 font-semibold uppercase tracking-wider mb-1 flex items-center gap-2">
                                                    <Target className="w-3 h-3" />
                                                    {car.brand}
                                                </div>
                                                <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors mb-2">{car.name}</h3>
                                            </div>

                                            <div className="flex items-center justify-between mb-4">
                                                <div className="text-2xl font-bold text-white flex items-center gap-2">
                                                    ₹{Number(car.price).toLocaleString()}
                                                    <span className="text-xs text-green-400 bg-green-900/20 px-2 py-1 rounded-lg">
                                                        +{Math.floor(Math.random() * 15)}%
                                                    </span>
                                                </div>
                                                <div className="flex items-center text-yellow-400">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} className={`w-4 h-4 ${i < 4 ? 'fill-yellow-400' : ''}`} />
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <motion.button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            navigate(`/edit-car/${car._id || car.id}`);
                                                        }}
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        className="p-2.5 bg-gradient-to-r from-gray-900 to-black border border-gray-800 rounded-xl text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </motion.button>
                                                    <motion.button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDelete(car._id || car.id!);
                                                        }}
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        className="p-2.5 bg-gradient-to-r from-red-900/20 to-black/20 border border-red-800/30 rounded-xl text-red-400 hover:text-red-300 hover:border-red-700/50 transition-all"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </motion.button>
                                                </div>
                                                <motion.button
                                                    whileHover={{ x: 5 }}
                                                    className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
                                                >
                                                    View Details
                                                    <ChevronRight className="w-4 h-4" />
                                                </motion.button>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredCars.map((car, index) => {
                                const isFavorite = favorites.has(car._id || car.id!);
                                return (
                                    <motion.div
                                        key={car._id || car.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        whileHover={{ x: 5 }}
                                        onClick={() => setSelectedCar(car)}
                                        className="group bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 cursor-pointer hover:border-red-800/50 transition-all shadow-lg"
                                    >
                                        <div className="flex items-center gap-6">
                                            {/* Image */}
                                            <div className="relative w-40 h-28 rounded-xl overflow-hidden flex-shrink-0">
                                                {car.image ? (
                                                    <img
                                                        src={car.image}
                                                        alt={car.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                                                        <CarIcon className="w-10 h-10 text-gray-600" />
                                                    </div>
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
                                            </div>

                                            {/* Details */}
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-3">
                                                    <div>
                                                        <div className="flex items-center gap-3 mb-1">
                                                            <span className="text-sm text-red-400 font-semibold uppercase tracking-wider">{car.brand}</span>
                                                            <span className="px-2 py-1 bg-gradient-to-r from-red-900/20 to-black/20 text-red-300 text-xs rounded-lg">{car.category}</span>
                                                        </div>
                                                        <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">{car.name}</h3>
                                                    </div>
                                                    <div className="text-2xl font-bold text-white">
                                                        ₹{Number(car.price).toLocaleString()}
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-6 text-gray-400">
                                                        <div className="flex items-center gap-2">
                                                            <Calendar className="w-4 h-4" />
                                                            <span>{car.year}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Gauge className="w-4 h-4" />
                                                            <span>{Math.floor(Math.random() * 30000)} km</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Battery className="w-4 h-4" />
                                                            <span>{Math.floor(Math.random() * 100)}%</span>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-3">
                                                        <button
                                                            onClick={(e) => toggleFavorite(car._id || car.id!, e)}
                                                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                                        >
                                                            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500' : ''}`} />
                                                        </button>
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                navigate(`/edit-car/${car._id || car.id}`);
                                                            }}
                                                            className="px-4 py-2 bg-gradient-to-r from-gray-900 to-black border border-gray-800 rounded-lg text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleDelete(car._id || car.id!);
                                                            }}
                                                            className="px-4 py-2 bg-gradient-to-r from-red-900/20 to-black/20 border border-red-800/30 rounded-lg text-red-400 hover:text-red-300 hover:border-red-700/50 transition-all"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Enhanced Vehicle Detail Modal */}
            <AnimatePresence>
                {selectedCar && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/70 backdrop-blur-md"
                            onClick={() => setSelectedCar(null)}
                        />

                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, y: 50 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 50 }}
                            className="relative bg-gradient-to-br from-gray-900 to-black backdrop-blur-xl rounded-3xl border border-gray-800 shadow-2xl w-full max-w-5xl overflow-hidden max-h-[90vh] overflow-y-auto"
                        >
                            {/* Header */}
                            <div className="sticky top-0 z-10 p-6 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-black">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <motion.div
                                            animate={{ rotate: [0, 360] }}
                                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                            className="p-3 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl"
                                        >
                                            <CarIcon className="w-6 h-6 text-white" />
                                        </motion.div>
                                        <div>
                                            <h2 className="text-2xl font-bold text-white">Premium Vehicle Details</h2>
                                            <p className="text-gray-400 text-sm">Complete specifications & analytics</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setZoomImage(!zoomImage)}
                                            className="p-3 bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-800 rounded-xl text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                                        >
                                            {zoomImage ? <Minus className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                                        </button>
                                        <button
                                            onClick={() => setSelectedCar(null)}
                                            className="p-3 bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-800 rounded-xl text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                                {/* Image Section with Zoom */}
                                <div>
                                    <motion.div
                                        animate={zoomImage ? { scale: 1.05 } : { scale: 1 }}
                                        className={`rounded-2xl overflow-hidden mb-6 ${zoomImage ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
                                        onClick={() => zoomImage && setZoomImage(false)}
                                    >
                                        {selectedCar.image ? (
                                            <img
                                                src={selectedCar.image}
                                                alt={selectedCar.name}
                                                className="w-full h-64 object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-64 bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                                                <CarIcon className="w-20 h-20 text-gray-600" />
                                            </div>
                                        )}
                                    </motion.div>
                                    
                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-2 gap-4">
                                        {[
                                            { label: 'Year', value: selectedCar.year, icon: <Calendar className="w-4 h-4" />, color: 'from-red-600/20 to-black/20' },
                                            { label: 'Category', value: selectedCar.category, icon: <Tag className="w-4 h-4" />, color: 'from-gray-900/50 to-black/50' },
                                            { label: 'Market Value', value: `₹${Number(selectedCar.price).toLocaleString()}`, icon: <DollarSign className="w-4 h-4" />, color: 'from-green-600/20 to-black/20' },
                                            { label: 'Status', value: 'Available', icon: <CheckCircle className="w-4 h-4" />, color: 'from-blue-600/20 to-black/20' },
                                        ].map((stat, i) => (
                                            <div key={i} className={`bg-gradient-to-br ${stat.color} p-4 rounded-xl border border-gray-800`}>
                                                <div className="flex items-center gap-2 mb-2">
                                                    {stat.icon}
                                                    <div className="text-sm text-gray-400">{stat.label}</div>
                                                </div>
                                                <div className="text-xl font-bold text-white">{stat.value}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Details Section */}
                                <div className="space-y-6">
                                    <div>
                                        <div className="text-sm text-red-400 font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
                                            <Sparkles className="w-4 h-4" />
                                            {selectedCar.brand}
                                        </div>
                                        <h3 className="text-3xl font-bold text-white mb-2">{selectedCar.name}</h3>
                                        <div className="text-4xl font-black bg-gradient-to-r from-red-500 to-red-300 bg-clip-text text-transparent mb-6">
                                            ₹{Number(selectedCar.price).toLocaleString()}
                                        </div>
                                    </div>

                                    {/* Performance Metrics */}
                                    <div className="space-y-4">
                                        <div className="p-4 bg-gradient-to-br from-red-900/10 to-black/20 rounded-xl border border-red-800/30">
                                            <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                                                <TrendingUp className="w-4 h-4" />
                                                Performance Metrics
                                            </h4>
                                            <div className="space-y-3">
                                                {[
                                                    { label: 'Market Demand', value: 85, color: 'from-green-500 to-green-600' },
                                                    { label: 'Investment Return', value: 72, color: 'from-yellow-500 to-yellow-600' },
                                                    { label: 'Popularity Index', value: 90, color: 'from-red-500 to-red-600' },
                                                ].map((metric, i) => (
                                                    <div key={i}>
                                                        <div className="flex justify-between text-sm mb-1">
                                                            <span className="text-gray-300">{metric.label}</span>
                                                            <span className="text-white font-bold">{metric.value}%</span>
                                                        </div>
                                                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                                            <motion.div
                                                                initial={{ width: 0 }}
                                                                animate={{ width: `${metric.value}%` }}
                                                                transition={{ delay: 0.3 * i, duration: 1 }}
                                                                className={`h-full bg-gradient-to-r ${metric.color} rounded-full`}
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Quick Actions */}
                                        <div className="flex items-center gap-4 pt-6">
                                            <motion.button
                                                onClick={() => {
                                                    navigate(`/edit-car/${selectedCar._id || selectedCar.id}`);
                                                    setSelectedCar(null);
                                                }}
                                                className="flex-1 px-6 py-4 bg-gradient-to-r from-red-600 to-red-800 text-white font-bold rounded-xl hover:shadow-xl hover:shadow-red-600/30 transition-all flex items-center justify-center gap-2 group"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <Edit className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                                Edit Vehicle Details
                                            </motion.button>
                                            <motion.button
                                                onClick={() => handleDelete(selectedCar._id || selectedCar.id!)}
                                                className="px-6 py-4 bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-800 text-red-400 font-bold rounded-xl hover:border-red-800/50 hover:text-red-300 hover:shadow-lg transition-all flex items-center justify-center gap-2"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <Trash2 className="w-5 h-5" />
                                                Delete
                                            </motion.button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}