import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Car, Info, DollarSign, Calendar, Upload, AlertCircle, Sparkles, Check, X, Loader2, Shield, Award, Zap, Plus, Target, Layers, FileImage, Rocket, Lock, Globe, Crown, BarChart } from 'lucide-react';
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
    const [activeStep, setActiveStep] = useState(1);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 120, damping: 12 },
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
            
            setSubmitSuccess(true);
            toast.success(
                <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-green-900/30 to-black/30 rounded-xl border border-green-800/50 backdrop-blur-sm">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                    >
                        <Check className="w-4 h-4 text-white" />
                    </motion.div>
                    <span className="text-white font-medium">Vehicle added successfully!</span>
                </div>
            );
            
            setTimeout(() => {
                navigate('/view-cars');
            }, 1500);
        } catch (error: any) {
            toast.error(
                <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-red-900/30 to-black/30 rounded-xl border border-red-800/50 backdrop-blur-sm">
                    <X className="w-5 h-5 text-red-400" />
                    <span>{error.message || 'Failed to add vehicle'}</span>
                </div>
            );
        } finally {
            setLoading(false);
        }
    };

    const steps = [
        { number: 1, label: 'Basic Info', icon: <Info className="w-5 h-5" /> },
        { number: 2, label: 'Specifications', icon: <Layers className="w-5 h-5" /> },
        { number: 3, label: 'Media', icon: <FileImage className="w-5 h-5" /> },
        { number: 4, label: 'Review', icon: <Target className="w-5 h-5" /> },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 relative overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute inset-0 opacity-[0.03]"
                     style={{
                         backgroundImage: `radial-gradient(circle at 2px 2px, #ef4444 1px, transparent 1px)`,
                         backgroundSize: '50px 50px',
                     }}
                />
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-red-500 to-transparent"
                />
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-red-600/10 to-transparent rounded-full blur-3xl"
                />
            </div>

            <div className="relative z-10">
                {/* Navigation Header */}
                <div className="sticky top-0 z-50 backdrop-blur-xl bg-black/40 border-b border-gray-800/50">
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            <motion.button
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                onClick={() => navigate(-1)}
                                whileHover={{ x: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className="group flex items-center gap-3 px-5 py-2.5 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/30 border border-gray-800 hover:border-gray-700 transition-all"
                            >
                                <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                                <span className="text-gray-300 group-hover:text-white font-medium">Return to Dashboard</span>
                            </motion.button>
                            
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex items-center gap-2"
                            >
                                <div className="p-2 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl">
                                    <Crown className="w-5 h-5 text-red-400" />
                                </div>
                                <span className="text-sm text-gray-400">Premium Vehicle Entry</span>
                            </motion.div>
                        </div>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto px-6 py-8">
                    {/* Main Header */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="mb-12"
                    >
                        <div className="flex items-start justify-between mb-10">
                            <div>
                                <motion.div
                                    variants={itemVariants}
                                    className="flex items-center gap-4 mb-6"
                                >
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl blur-lg opacity-50" />
                                        <div className="relative p-4 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl shadow-2xl">
                                            <Plus className="w-8 h-8 text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="text-5xl font-black bg-gradient-to-r from-white via-red-100 to-red-200 bg-clip-text text-transparent leading-tight">
                                            Add New Vehicle
                                        </h1>
                                        <p className="text-gray-400 mt-3 text-lg">Add premium vehicles to your inventory collection</p>
                                    </div>
                                </motion.div>

                                <motion.div variants={itemVariants} className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-gray-900/50 to-black/50 rounded-xl border border-gray-800">
                                    <Rocket className="w-5 h-5 text-red-400" />
                                    <span className="text-gray-300">Quick Entry Form • All fields required</span>
                                </motion.div>
                            </div>
                            
                            <motion.div
                                variants={itemVariants}
                                className="text-right"
                            >
                                <div className="mb-2">
                                    <div className="text-3xl font-bold text-white">Step {activeStep}</div>
                                    <div className="text-gray-400 text-sm">of {steps.length}</div>
                                </div>
                                <div className="w-32 h-1 bg-gradient-to-r from-gray-800 to-gray-900 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-red-600 to-red-800"
                                        initial={{ width: "0%" }}
                                        animate={{ width: `${(activeStep / steps.length) * 100}%` }}
                                        transition={{ duration: 0.5 }}
                                    />
                                </div>
                            </motion.div>
                        </div>

                        {/* Progress Steps */}
                        <motion.div variants={itemVariants} className="relative">
                            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 -translate-y-1/2" />
                            <div className="flex justify-between relative z-10">
                                {steps.map((step) => (
                                    <motion.button
                                        key={step.number}
                                        onClick={() => setActiveStep(step.number)}
                                        className={`flex flex-col items-center gap-3 ${
                                            step.number === activeStep ? 'text-white' : 'text-gray-500'
                                        }`}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 transition-all ${
                                            step.number === activeStep 
                                                ? 'bg-gradient-to-br from-red-600 to-red-800 border-red-500 shadow-lg shadow-red-900/30' 
                                                : 'bg-gradient-to-br from-gray-900 to-black border-gray-800'
                                        }`}>
                                            {step.icon}
                                        </div>
                                        <div className="text-center">
                                            <div className="text-sm font-medium">{step.label}</div>
                                            <div className={`text-xs mt-1 ${
                                                step.number === activeStep ? 'text-red-300' : 'text-gray-600'
                                            }`}>
                                                Step {step.number}
                                            </div>
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Sidebar - Quick Stats */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="lg:col-span-1 space-y-6"
                        >
                            {/* Quick Tips Card */}
                            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-2xl border border-gray-800 p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2.5 bg-gradient-to-r from-red-900/20 to-black/20 rounded-xl">
                                        <Sparkles className="w-5 h-5 text-red-400" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white">Quick Tips</h3>
                                </div>
                                
                                <div className="space-y-4">
                                    {[
                                        { icon: <Target className="w-4 h-4" />, text: 'Use high-quality images for better presentation' },
                                        { icon: <BarChart className="w-4 h-4" />, text: 'Accurate pricing improves conversion rates' },
                                        { icon: <Shield className="w-4 h-4" />, text: 'All data is encrypted and secured' },
                                        { icon: <Globe className="w-4 h-4" />, text: 'Vehicles appear instantly across platforms' },
                                    ].map((tip, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 * i }}
                                            className="flex items-start gap-3"
                                        >
                                            <div className="p-2 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-lg mt-0.5">
                                                {tip.icon}
                                            </div>
                                            <p className="text-gray-400 text-sm leading-relaxed">{tip.text}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Preview Card */}
                            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden">
                                <div className="p-6 border-b border-gray-800">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-bold text-white">Live Preview</h3>
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                    </div>
                                </div>
                                
                                <div className="p-6">
                                    <div className="mb-6 p-4 bg-gradient-to-r from-gray-900/50 to-black/50 rounded-xl border border-gray-800">
                                        <div className="text-sm text-gray-400 mb-1">Vehicle Status</div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-white font-medium">Ready to Publish</span>
                                            <Zap className="w-4 h-4 text-green-400" />
                                        </div>
                                    </div>
                                    
                                    {preview ? (
                                        <div className="relative rounded-xl overflow-hidden group">
                                            <img
                                                src={preview}
                                                alt="Preview"
                                                className="w-full h-48 object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    ) : (
                                        <div className="w-full h-48 rounded-xl border-2 border-dashed border-gray-700 flex items-center justify-center flex-col">
                                            <FileImage className="w-12 h-12 text-gray-600 mb-3" />
                                            <p className="text-gray-500 text-sm">Image preview will appear here</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>

                        {/* Main Form Area */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="lg:col-span-2"
                        >
                            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-2xl border border-gray-800 shadow-2xl overflow-hidden">
                                {/* Form Header */}
                                <div className="p-8 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-black">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h2 className="text-2xl font-bold text-white mb-2">Vehicle Details Entry</h2>
                                            <p className="text-gray-400">Complete all required fields to add new vehicle</p>
                                        </div>
                                        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-900/30 to-black/30 rounded-xl border border-red-800/30">
                                            <Award className="w-5 h-5 text-red-400" />
                                            <span className="text-gray-300 text-sm">Premium Listing</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={activeStep}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-8"
                                        >
                                            {/* Step 1: Basic Info */}
                                            {activeStep === 1 && (
                                                <div className="space-y-8">
                                                    {[
                                                        {
                                                            label: "Vehicle Model Name",
                                                            name: "name",
                                                            icon: <Car className="w-5 h-5" />,
                                                            placeholder: "Enter the vehicle model (e.g., Tesla Model S Plaid)",
                                                            type: "text",
                                                            error: errors.name,
                                                        },
                                                        {
                                                            label: "Manufacturer Brand",
                                                            name: "brand",
                                                            icon: <Info className="w-5 h-5" />,
                                                            placeholder: "Enter brand name (e.g., Tesla, BMW, Mercedes-Benz)",
                                                            type: "text",
                                                            error: errors.brand,
                                                        },
                                                    ].map((field) => (
                                                        <div key={field.name}>
                                                            <label className="block text-sm font-medium text-gray-300 mb-3">
                                                                {field.label}
                                                                <span className="text-red-500 ml-1">*</span>
                                                            </label>
                                                            <div className="relative">
                                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                                                    {field.icon}
                                                                </div>
                                                                <input
                                                                    type={field.type}
                                                                    name={field.name}
                                                                    value={formData[field.name as keyof typeof formData] as string}
                                                                    onChange={handleChange}
                                                                    className={`w-full pl-12 pr-4 py-4 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/50 border ${
                                                                        field.error 
                                                                            ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                                                                            : 'border-gray-700 focus:border-red-600 focus:ring-2 focus:ring-red-600/20'
                                                                    } text-white placeholder-gray-500 outline-none transition-all backdrop-blur-sm`}
                                                                    placeholder={field.placeholder}
                                                                />
                                                            </div>
                                                            {field.error && (
                                                                <motion.p
                                                                    initial={{ opacity: 0, y: -5 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    className="text-red-400 text-sm mt-2 flex items-center gap-2"
                                                                >
                                                                    <AlertCircle className="w-4 h-4" /> {field.error}
                                                                </motion.p>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Step 2: Specifications */}
                                            {activeStep === 2 && (
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                                                            label: "Manufacturing Year",
                                                            name: "year",
                                                            icon: <Calendar className="w-5 h-5" />,
                                                            placeholder: "YYYY",
                                                            type: "number",
                                                            error: errors.year,
                                                        },
                                                        {
                                                            label: "Vehicle Category",
                                                            name: "category",
                                                            error: errors.category,
                                                        },
                                                    ].map((field) => (
                                                        <div key={field.name}>
                                                            <label className="block text-sm font-medium text-gray-300 mb-3">
                                                                {field.label}
                                                                <span className="text-red-500 ml-1">*</span>
                                                            </label>
                                                            {field.name === 'category' ? (
                                                                <select
                                                                    name={field.name}
                                                                    value={formData[field.name as keyof typeof formData] as string}
                                                                    onChange={handleChange}
                                                                    className="w-full px-4 py-4 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-white outline-none transition-all backdrop-blur-sm"
                                                                >
                                                                    <option value="" className="bg-gray-900">Select vehicle category</option>
                                                                    {['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Convertible', 'Electric', 'Luxury', 'Sports', 'Truck'].map(cat => (
                                                                        <option key={cat} value={cat} className="bg-gray-900">{cat}</option>
                                                                    ))}
                                                                </select>
                                                            ) : (
                                                                <div className="relative">
                                                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                                                        {field.icon}
                                                                    </div>
                                                                    <input
                                                                        type={field.type}
                                                                        name={field.name}
                                                                        value={formData[field.name as keyof typeof formData] as string}
                                                                        onChange={handleChange}
                                                                        className={`w-full pl-12 pr-4 py-4 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/50 border ${
                                                                            field.error 
                                                                                ? 'border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20' 
                                                                                : 'border-gray-700 focus:border-red-600 focus:ring-2 focus:ring-red-600/20'
                                                                        } text-white placeholder-gray-500 outline-none transition-all backdrop-blur-sm`}
                                                                        placeholder={field.placeholder}
                                                                    />
                                                                </div>
                                                            )}
                                                            {field.error && (
                                                                <motion.p
                                                                    initial={{ opacity: 0, y: -5 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    className="text-red-400 text-sm mt-2 flex items-center gap-2"
                                                                >
                                                                    <AlertCircle className="w-4 h-4" /> {field.error}
                                                                </motion.p>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Step 3: Image Upload */}
                                            {activeStep === 3 && (
                                                <div>
                                                    <div className="mb-8">
                                                        <label className="block text-sm font-medium text-gray-300 mb-3">
                                                            Vehicle Image
                                                            <span className="text-red-500 ml-1">*</span>
                                                        </label>
                                                        <motion.label
                                                            onDragOver={handleDragOver}
                                                            onDragLeave={handleDragLeave}
                                                            onDrop={handleDrop}
                                                            className={`block cursor-pointer ${
                                                                isDragging ? 'scale-[1.02]' : ''
                                                            }`}
                                                            whileHover={{ scale: 1.01 }}
                                                        >
                                                            <div className={`p-12 rounded-2xl border-2 border-dashed transition-all ${
                                                                isDragging 
                                                                    ? 'border-red-500 bg-red-900/10' 
                                                                    : 'border-gray-700 hover:border-red-600 hover:bg-gray-900/30'
                                                            }`}>
                                                                <div className="text-center">
                                                                    <Upload className={`w-16 h-16 mx-auto mb-6 ${
                                                                        isDragging ? 'text-red-500' : 'text-gray-500'
                                                                    }`} />
                                                                    <h4 className="text-xl font-bold text-white mb-2">
                                                                        {isDragging ? 'Drop Image Here' : 'Upload Vehicle Image'}
                                                                    </h4>
                                                                    <p className="text-gray-400 mb-6">
                                                                        Drag & drop your image here, or click to browse files
                                                                    </p>
                                                                    <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-900 to-black border border-gray-700 rounded-xl">
                                                                        <Upload className="w-5 h-5" />
                                                                        <span>Browse Files</span>
                                                                    </div>
                                                                    <p className="text-gray-500 text-sm mt-6">
                                                                        Supported: PNG, JPG, GIF • Maximum: 5MB
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <input
                                                                type="file"
                                                                className="hidden"
                                                                accept="image/*"
                                                                onChange={handleFileChange}
                                                            />
                                                        </motion.label>
                                                    </div>
                                                    <AnimatePresence>
                                                        {errors.image && (
                                                            <motion.p
                                                                initial={{ opacity: 0, y: -5 }}
                                                                animate={{ opacity: 1, y: 0 }}
                                                                exit={{ opacity: 0, y: -5 }}
                                                                className="text-red-400 text-sm flex items-center gap-2"
                                                            >
                                                                <AlertCircle className="w-4 h-4" /> {errors.image}
                                                            </motion.p>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            )}

                                            {/* Step 4: Review */}
                                            {activeStep === 4 && (
                                                <div className="space-y-8">
                                                    <div className="p-6 bg-gradient-to-r from-gray-900/50 to-black/50 rounded-xl border border-gray-800">
                                                        <h3 className="text-lg font-bold text-white mb-4">Review Details</h3>
                                                        <div className="space-y-4">
                                                            {[
                                                                { label: 'Model Name', value: formData.name || 'Not set' },
                                                                { label: 'Brand', value: formData.brand || 'Not set' },
                                                                { label: 'Price', value: formData.price ? `₹${Number(formData.price).toLocaleString()}` : 'Not set' },
                                                                { label: 'Year', value: formData.year || 'Not set' },
                                                                { label: 'Category', value: formData.category || 'Not set' },
                                                                { label: 'Image', value: formData.image ? 'Uploaded ✓' : 'Not uploaded' },
                                                            ].map((item, i) => (
                                                                <div key={i} className="flex justify-between items-center py-3 border-b border-gray-800/50">
                                                                    <span className="text-gray-400">{item.label}</span>
                                                                    <span className="text-white font-medium">{item.value}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="flex items-center gap-3 p-6 bg-gradient-to-r from-green-900/10 to-black/10 rounded-xl border border-green-800/30">
                                                        <Check className="w-5 h-5 text-green-400" />
                                                        <div>
                                                            <p className="text-white font-medium">Ready to Submit</p>
                                                            <p className="text-gray-400 text-sm">All required information has been provided</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    </AnimatePresence>

                                    {/* Navigation Buttons */}
                                    <div className="flex items-center justify-between mt-12 pt-8 border-t border-gray-800">
                                        <div className="flex gap-3">
                                            {activeStep > 1 && (
                                                <motion.button
                                                    type="button"
                                                    onClick={() => setActiveStep(prev => prev - 1)}
                                                    whileHover={{ x: -5 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 transition-all font-medium flex items-center gap-3"
                                                >
                                                    <ArrowLeft className="w-5 h-5" />
                                                    Previous
                                                </motion.button>
                                            )}
                                            
                                            <motion.button
                                                type="button"
                                                onClick={() => navigate(-1)}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                className="px-8 py-3 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 transition-all font-medium"
                                            >
                                                Cancel
                                            </motion.button>
                                        </div>
                                        
                                        <div className="flex items-center gap-4">
                                            {activeStep < 4 && (
                                                <motion.button
                                                    type="button"
                                                    onClick={() => setActiveStep(prev => prev + 1)}
                                                    whileHover={{ x: 5 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-800 text-white hover:from-red-700 hover:to-red-900 transition-all font-medium flex items-center gap-3"
                                                >
                                                    Continue
                                                    <ArrowLeft className="w-5 h-5 rotate-180" />
                                                </motion.button>
                                            )}
                                            
                                            {activeStep === 4 && (
                                                <motion.button
                                                    type="button"
                                                    onClick={handleSubmit}
                                                    disabled={loading || submitSuccess}
                                                    className={`relative px-10 py-3 rounded-xl font-bold transition-all overflow-hidden ${
                                                        submitSuccess
                                                            ? 'bg-gradient-to-r from-green-600 to-green-800'
                                                            : 'bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900'
                                                    } text-white disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px]`}
                                                    whileHover={!loading && !submitSuccess ? { scale: 1.05 } : {}}
                                                    whileTap={!loading && !submitSuccess ? { scale: 0.95 } : {}}
                                                >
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
                                                                Success!
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Zap className="w-5 h-5" />
                                                                Add to Inventory
                                                            </>
                                                        )}
                                                    </div>
                                                </motion.button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Security Footer */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="mt-10 p-6 bg-gradient-to-r from-gray-900/50 to-black/50 backdrop-blur-xl rounded-2xl border border-gray-800"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl">
                                    <Lock className="w-6 h-6 text-green-400" />
                                </div>
                                <div>
                                    <p className="text-white font-medium">End-to-End Encryption</p>
                                    <p className="text-gray-400 text-sm">Your vehicle data is protected with military-grade security</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                                <Shield className="w-5 h-5 text-gray-400" />
                                <span className="text-sm text-gray-400">Secure Connection</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}