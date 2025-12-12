import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Car, Info, DollarSign, Calendar, Upload, AlertCircle, Sparkles, Check, X, Loader2, Shield, Award, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import * as api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

export default function AddCar() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        brand: '',
        price: '',
        category: '',
        year: '',
        image: null as File | null,
    });
    const [preview, setPreview] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isDragging, setIsDragging] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100, damping: 15 },
        },
    };

    const cardVariants = {
        hidden: { scale: 0.9, opacity: 0, y: 50 },
        visible: {
            scale: 1,
            opacity: 1,
            y: 0,
            transition: { type: "spring", damping: 20, stiffness: 100 },
        },
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Car name is required';
        } else if (formData.name.length < 3) {
            newErrors.name = 'Car name must be at least 3 characters';
        }

        if (!formData.brand.trim()) {
            newErrors.brand = 'Brand is required';
        } else if (formData.brand.length < 2) {
            newErrors.brand = 'Brand must be valid';
        }

        if (!formData.price) {
            newErrors.price = 'Price is required';
        } else if (Number(formData.price) <= 0) {
            newErrors.price = 'Price must be greater than 0';
        }

        if (!formData.year) {
            newErrors.year = 'Year is required';
        } else {
            const yearNum = Number(formData.year);
            const currentYear = new Date().getFullYear();
            if (yearNum < 1900 || yearNum > currentYear + 1) {
                newErrors.year = `Year must be between 1900 and ${currentYear + 1}`;
            }
        }

        if (!formData.category) {
            newErrors.category = 'Please select a category';
        }

        if (formData.image && formData.image.size > 5 * 1024 * 1024) {
            newErrors.image = 'Image size must be less than 5MB';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setIsDragging(false);
        
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            handleFileUpload(file);
        } else {
            toast.error('Please upload an image file');
        }
    };

    const handleFileUpload = (file: File) => {
        if (file.size > 5 * 1024 * 1024) {
            setErrors(prev => ({ ...prev, image: 'Image size must be less than 5MB' }));
            return;
        }
        
        setFormData(prev => ({ ...prev, image: file }));
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result as string);
        reader.readAsDataURL(file);
        setErrors(prev => ({ ...prev, image: '' }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            handleFileUpload(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) {
            toast.error('Please fix the errors in the form');
            return;
        }

        try {
            setLoading(true);
            const payload = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
                if (value !== null && value !== '') {
                    payload.append(key, value as string | Blob);
                }
            });

            await api.createCar(payload);
            
            // Success animation
            setSubmitSuccess(true);
            toast.success(
                <div className="flex items-center gap-2">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
                    >
                        <Check className="w-3 h-3 text-white" />
                    </motion.div>
                    Car added successfully!
                </div>
            );
            
            // Navigate after success animation
            setTimeout(() => {
                navigate('/view-cars');
            }, 1500);
        } catch (error: any) {
            toast.error(
                <div className="flex items-center gap-2">
                    <X className="w-5 h-5 text-red-500" />
                    {error.message || 'Failed to add car'}
                </div>
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 py-8 px-4 relative overflow-hidden"
        >
            {/* Animated Background Elements */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {/* Animated grid pattern */}
                <div className="absolute inset-0 opacity-[0.03]"
                     style={{
                         backgroundImage: `linear-gradient(to right, #ef4444 1px, transparent 1px),
                                           linear-gradient(to bottom, #ef4444 1px, transparent 1px)`,
                         backgroundSize: '50px 50px',
                     }}
                />
                
                {/* Floating particles */}
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-red-500 rounded-full"
                        initial={{
                            x: Math.random() * 100 + 'vw',
                            y: Math.random() * 100 + 'vh',
                        }}
                        animate={{
                            y: [null, '-20px', '0px'],
                            opacity: [0.3, 0.7, 0.3],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}

                {/* Gradient orbs */}
                <motion.div
                    className="absolute -left-32 top-32 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                    className="absolute -right-32 bottom-32 w-96 h-96 bg-black/20 rounded-full blur-3xl"
                    animate={{
                        scale: [1.1, 1, 1.1],
                        opacity: [0.4, 0.2, 0.4],
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="mb-10"
                >
                    <motion.button
                        variants={itemVariants}
                        onClick={() => navigate(-1)}
                        className="group flex items-center text-gray-400 hover:text-white transition mb-6"
                        whileHover={{ x: -5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Dashboard
                    </motion.button>
                    
                    <motion.div variants={itemVariants} className="flex items-center gap-4 mb-2">
                        <motion.div
                            initial={{ rotate: -180, scale: 0 }}
                            animate={{ rotate: 0, scale: 1 }}
                            transition={{ type: "spring", delay: 0.3 }}
                            className="p-3 bg-gradient-to-br from-red-600 to-black rounded-xl shadow-xl"
                        >
                            <Car className="w-7 h-7 text-white" />
                        </motion.div>
                        <div>
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-red-100 to-red-200 bg-clip-text text-transparent">
                                Add New Vehicle
                            </h1>
                            <p className="text-gray-400 mt-2">Enter vehicle details to add to premium inventory</p>
                        </div>
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="ml-auto"
                        >
                            <Sparkles className="w-6 h-6 text-red-500" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Form Card */}
                <motion.form
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    onSubmit={handleSubmit}
                    className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-800 overflow-hidden"
                >
                    {/* Form Header */}
                    <div className="border-b border-gray-800 p-6 bg-gradient-to-r from-gray-900 to-black">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gradient-to-br from-red-600 to-red-800 rounded-lg">
                                    <Shield className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white">Premium Vehicle Entry</h2>
                                    <p className="text-gray-400 text-sm">All fields are required for inventory management</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-red-900/50 to-black/50 rounded-lg border border-gray-800">
                                <Award className="w-4 h-4 text-red-400" />
                                <span className="text-sm text-gray-300">Premium Listing</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 space-y-10">
                        {/* Basic Information */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                                    <span className="text-white text-sm font-bold">1</span>
                                </div>
                                <h3 className="text-lg font-bold text-white">Basic Information</h3>
                                <div className="h-px flex-1 bg-gradient-to-r from-red-600/50 to-transparent ml-4"></div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[
                                    {
                                        label: "Car Name",
                                        name: "name",
                                        icon: <Car className="w-5 h-5" />,
                                        placeholder: "e.g. Tesla Model 3 Performance",
                                        error: errors.name,
                                    },
                                    {
                                        label: "Brand",
                                        name: "brand",
                                        icon: <Info className="w-5 h-5" />,
                                        placeholder: "e.g. Tesla, BMW, Mercedes",
                                        error: errors.brand,
                                    },
                                ].map((field) => (
                                    <motion.div key={field.name} variants={itemVariants}>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">
                                            {field.label}
                                        </label>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                                {field.icon}
                                            </div>
                                            <input
                                                type="text"
                                                name={field.name}
                                                value={formData[field.name as keyof typeof formData] as string}
                                                onChange={handleChange}
                                                className={`w-full pl-12 pr-4 py-3 rounded-xl bg-gray-900/50 border ${
                                                    field.error 
                                                        ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                                                        : 'border-gray-700 focus:border-red-600 focus:ring-2 focus:ring-red-600/20'
                                                } text-white placeholder-gray-500 outline-none transition-all`}
                                                placeholder={field.placeholder}
                                            />
                                        </div>
                                        <AnimatePresence>
                                            {field.error && (
                                                <motion.p
                                                    initial={{ opacity: 0, y: -10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                    className="text-red-400 text-xs mt-2 flex items-center gap-1"
                                                >
                                                    <AlertCircle className="w-3 h-3" /> {field.error}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Vehicle Details */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                                    <span className="text-white text-sm font-bold">2</span>
                                </div>
                                <h3 className="text-lg font-bold text-white">Vehicle Specifications</h3>
                                <div className="h-px flex-1 bg-gradient-to-r from-red-600/50 to-transparent ml-4"></div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    {
                                        label: "Price (₹)",
                                        name: "price",
                                        icon: <DollarSign className="w-5 h-5" />,
                                        placeholder: "0.00",
                                        type: "number",
                                        error: errors.price,
                                    },
                                    {
                                        label: "Year",
                                        name: "year",
                                        icon: <Calendar className="w-5 h-5" />,
                                        placeholder: "YYYY",
                                        type: "number",
                                        error: errors.year,
                                    },
                                    {
                                        label: "Category",
                                        name: "category",
                                        error: errors.category,
                                    },
                                ].map((field) => (
                                    <motion.div key={field.name} variants={itemVariants}>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">
                                            {field.label}
                                        </label>
                                        {field.name === 'category' ? (
                                            <div className="relative">
                                                <select
                                                    name={field.name}
                                                    value={formData[field.name as keyof typeof formData] as string}
                                                    onChange={handleChange}
                                                    className={`w-full px-4 py-3 rounded-xl bg-gray-900/50 border ${
                                                        field.error 
                                                            ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                                                            : 'border-gray-700 focus:border-red-600 focus:ring-2 focus:ring-red-600/20'
                                                    } text-white outline-none transition-all appearance-none`}
                                                >
                                                    <option value="" className="bg-gray-900">Select Type</option>
                                                    {['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Convertible', 'Electric', 'Luxury', 'Sports', 'Truck'].map(cat => (
                                                        <option key={cat} value={cat} className="bg-gray-900">{cat}</option>
                                                    ))}
                                                </select>
                                                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                                    ▼
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="relative">
                                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                                    {field.icon}
                                                </div>
                                                <input
                                                    type={field.type}
                                                    name={field.name}
                                                    value={formData[field.name as keyof typeof formData] as string}
                                                    onChange={handleChange}
                                                    className={`w-full pl-12 pr-4 py-3 rounded-xl bg-gray-900/50 border ${
                                                        field.error 
                                                            ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                                                            : 'border-gray-700 focus:border-red-600 focus:ring-2 focus:ring-red-600/20'
                                                    } text-white placeholder-gray-500 outline-none transition-all`}
                                                    placeholder={field.placeholder}
                                                />
                                            </div>
                                        )}
                                        <AnimatePresence>
                                            {field.error && (
                                                <motion.p
                                                    initial={{ opacity: 0, y: -10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                    className="text-red-400 text-xs mt-2 flex items-center gap-1"
                                                >
                                                    <AlertCircle className="w-3 h-3" /> {field.error}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Image Upload */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                                    <span className="text-white text-sm font-bold">3</span>
                                </div>
                                <h3 className="text-lg font-bold text-white">Vehicle Image</h3>
                                <div className="h-px flex-1 bg-gradient-to-r from-red-600/50 to-transparent ml-4"></div>
                            </div>
                            
                            <div className="flex items-center justify-center w-full">
                                <AnimatePresence mode="wait">
                                    {preview ? (
                                        <motion.div
                                            key="preview"
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0.8, opacity: 0 }}
                                            className="relative w-full h-80 rounded-2xl overflow-hidden group"
                                        >
                                            <motion.img
                                                initial={{ scale: 1.1 }}
                                                animate={{ scale: 1 }}
                                                src={preview}
                                                alt="Preview"
                                                className="w-full h-full object-cover"
                                            />
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                whileHover={{ opacity: 1 }}
                                                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-center p-6"
                                            >
                                                <motion.button
                                                    type="button"
                                                    onClick={() => { setPreview(null); setFormData(prev => ({ ...prev, image: null })); }}
                                                    className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-xl hover:from-red-700 hover:to-red-900 transition-all flex items-center gap-2"
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <X className="w-4 h-4" />
                                                    Remove Image
                                                </motion.button>
                                            </motion.div>
                                        </motion.div>
                                    ) : (
                                        <motion.label
                                            key="upload"
                                            initial={{ scale: 0.9, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0.9, opacity: 0 }}
                                            onDragOver={handleDragOver}
                                            onDragLeave={handleDragLeave}
                                            onDrop={handleDrop}
                                            className={`flex flex-col items-center justify-center w-full h-80 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 ${
                                                isDragging
                                                    ? 'border-red-500 bg-red-900/10 scale-[1.02]'
                                                    : 'border-gray-700 hover:border-red-600 hover:bg-gray-900/30'
                                            }`}
                                        >
                                            <motion.div
                                                animate={isDragging ? { y: [0, -10, 0] } : {}}
                                                transition={{ repeat: Infinity, duration: 0.5 }}
                                                className="flex flex-col items-center justify-center pt-5 pb-6"
                                            >
                                                <Upload className={`w-12 h-12 mb-4 ${isDragging ? 'text-red-500' : 'text-gray-500'}`} />
                                                <p className="mb-2 text-sm text-gray-300">
                                                    <span className="font-semibold">Click to upload</span> or drag and drop
                                                </p>
                                                <p className="text-xs text-gray-500">PNG, JPG, GIF (MAX. 5MB)</p>
                                                {isDragging && (
                                                    <motion.p
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        className="text-red-500 text-sm mt-3"
                                                    >
                                                        Drop your image here
                                                    </motion.p>
                                                )}
                                            </motion.div>
                                            <input
                                                type="file"
                                                className="hidden"
                                                accept="image/*"
                                                onChange={handleFileChange}
                                            />
                                        </motion.label>
                                    )}
                                </AnimatePresence>
                            </div>
                            <AnimatePresence>
                                {errors.image && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="text-red-400 text-xs mt-2 flex items-center gap-1"
                                    >
                                        <AlertCircle className="w-3 h-3" /> {errors.image}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>

                    {/* Form Footer */}
                    <div className="border-t border-gray-800 px-8 py-6 bg-gradient-to-r from-gray-900/50 to-black/50">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            <motion.button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="px-8 py-3 rounded-xl border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 hover:bg-gray-900/50 transition-all font-medium flex items-center gap-2"
                                whileHover={{ scale: 1.02, x: -3 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Cancel
                            </motion.button>
                            
                            <motion.button
                                type="submit"
                                disabled={loading || submitSuccess}
                                className={`relative px-10 py-3 rounded-xl font-bold transition-all overflow-hidden ${
                                    submitSuccess
                                        ? 'bg-gradient-to-r from-green-600 to-green-800'
                                        : 'bg-gradient-to-r from-red-600 via-red-700 to-black hover:from-red-700 hover:via-red-800 hover:to-gray-900'
                                } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
                                whileHover={!loading && !submitSuccess ? { scale: 1.05 } : {}}
                                whileTap={!loading && !submitSuccess ? { scale: 0.95 } : {}}
                            >
                                <motion.div
                                    initial={false}
                                    animate={{ scale: submitSuccess ? 1 : 0 }}
                                    className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-800"
                                />
                                
                                <div className="relative flex items-center justify-center gap-3">
                                    {loading ? (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                            >
                                                <Loader2 className="w-5 h-5" />
                                            </motion.div>
                                            Processing...
                                        </>
                                    ) : submitSuccess ? (
                                        <>
                                            <Check className="w-5 h-5" />
                                            Success! Redirecting...
                                        </>
                                    ) : (
                                        <>
                                            <Zap className="w-5 h-5" />
                                            Add Premium Vehicle
                                        </>
                                    )}
                                </div>
                                
                                {/* Button glow effect */}
                                {!loading && !submitSuccess && (
                                    <motion.div
                                        animate={{
                                            opacity: [0.5, 1, 0.5],
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-transparent to-transparent blur-xl"
                                    />
                                )}
                            </motion.button>
                        </div>
                        
                        {/* Progress indicator */}
                        <div className="flex items-center gap-4 mt-6">
                            {[1, 2, 3, 4].map((step) => (
                                <React.Fragment key={step}>
                                    <motion.div
                                        animate={{ scale: submitSuccess && step === 4 ? [1, 1.2, 1] : 1 }}
                                        transition={{ repeat: Infinity, duration: 2 }}
                                        className={`w-2 h-2 rounded-full ${
                                            step <= 3 ? 'bg-red-500' : 'bg-gray-700'
                                        }`}
                                    />
                                    {step < 4 && (
                                        <div className="flex-1 h-0.5 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800" />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                        <p className="text-gray-500 text-sm mt-3 text-center">
                            Step 3 of 4 • Final Review
                        </p>
                    </div>
                </motion.form>

                {/* Security Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex items-center justify-center gap-2 mt-8 text-gray-500 text-sm"
                >
                    <Shield className="w-4 h-4" />
                    <span>Secure SSL Connection • Your data is protected</span>
                </motion.div>
            </div>
        </motion.div>
    );
}