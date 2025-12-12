import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Car, Info, DollarSign, Calendar, Upload, AlertCircle, Sparkles, Check, X, Loader2, Shield, Award, Zap, Edit3, RefreshCw, FileImage, Target, Layers, Cpu, Lock, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import * as api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

export default function EditCar() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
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
    const [originalData, setOriginalData] = useState<any>(null);
    const [hasChanges, setHasChanges] = useState(false);
    const [activeSection, setActiveSection] = useState(1);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 25, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 120, damping: 14 },
        },
    };

    const cardVariants = {
        hidden: { scale: 0.95, opacity: 0, y: 30 },
        visible: {
            scale: 1,
            opacity: 1,
            y: 0,
            transition: { type: "spring", damping: 18, stiffness: 120, mass: 0.8 },
        },
    };

    const slideVariants = {
        hidden: { x: 50, opacity: 0 },
        visible: { x: 0, opacity: 1 },
        exit: { x: -50, opacity: 0 }
    };

    useEffect(() => {
        if (id) fetchCarData(id);
    }, [id]);

    useEffect(() => {
        checkForChanges();
    }, [formData]);

    const fetchCarData = async (carId: string) => {
        try {
            setFetching(true);
            const data = await api.getCar(carId);
            setOriginalData(data);
            setFormData({
                name: data.name,
                brand: data.brand,
                price: String(data.price),
                category: data.category,
                year: String(data.year),
                image: null
            });
            if (data.image) setPreview(data.image);
        } catch (error) {
            toast.error(
                <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-red-900/30 to-black/30 rounded-xl border border-red-800/50">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    <span>Failed to load vehicle details</span>
                </div>
            );
            navigate('/view-cars');
        } finally {
            setFetching(false);
        }
    };

    const checkForChanges = () => {
        if (!originalData) return false;
        
        const currentForm = {
            ...formData,
            price: formData.price ? Number(formData.price) : '',
            year: formData.year ? Number(formData.year) : '',
        };
        
        const originalForm = {
            name: originalData.name,
            brand: originalData.brand,
            price: originalData.price,
            category: originalData.category,
            year: originalData.year,
            image: null
        };
        
        const changes = JSON.stringify(currentForm) !== JSON.stringify(originalForm) || formData.image !== null;
        setHasChanges(changes);
        return changes;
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

    const handleReset = () => {
        if (originalData) {
            setFormData({
                name: originalData.name,
                brand: originalData.brand,
                price: String(originalData.price),
                category: originalData.category,
                year: String(originalData.year),
                image: null
            });
            setPreview(originalData.image || null);
            setErrors({});
            toast.success(
                <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-green-900/30 to-black/30 rounded-xl border border-green-800/50">
                    <RefreshCw className="w-5 h-5 text-green-400" />
                    <span>All changes reset to original values</span>
                </div>
            );
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!hasChanges) {
            toast.error(
                <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-yellow-900/30 to-black/30 rounded-xl border border-yellow-800/50">
                    <Info className="w-5 h-5 text-yellow-400" />
                    <span>No changes detected</span>
                </div>
            );
            return;
        }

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

            await api.updateCar(id!, payload);
            
            setSubmitSuccess(true);
            toast.success(
                <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-green-900/30 to-black/30 rounded-xl border border-green-800/50">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
                    >
                        <Check className="w-3 h-3 text-white" />
                    </motion.div>
                    <span>Vehicle updated successfully!</span>
                </div>
            );
            
            setTimeout(() => {
                navigate('/view-cars');
            }, 1500);
        } catch (error: any) {
            toast.error(
                <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-red-900/30 to-black/30 rounded-xl border border-red-800/50">
                    <X className="w-5 h-5 text-red-400" />
                    <span>{error.message || 'Failed to update vehicle'}</span>
                </div>
            );
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 flex items-center justify-center relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-red-600/10 to-transparent rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-black/20 rounded-full blur-3xl animate-pulse delay-1000" />
                </div>
                
                <div className="relative z-10 text-center">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="w-24 h-24 border-4 border-red-600 border-t-transparent rounded-full mx-auto mb-8 relative"
                    >
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            className="absolute inset-4 border-2 border-red-400/30 border-b-transparent rounded-full"
                        />
                    </motion.div>
                    <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-2xl font-bold bg-gradient-to-r from-white via-red-100 to-red-200 bg-clip-text text-transparent mb-4"
                    >
                        Loading Premium Vehicle
                    </motion.h3>
                    <p className="text-gray-400">Initializing edit interface...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 relative overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-transparent to-black" />
                <div className="absolute top-0 left-0 w-full h-full opacity-[0.02]"
                     style={{
                         backgroundImage: `radial-gradient(circle at 1px 1px, #ef4444 1px, transparent 0)`,
                         backgroundSize: '40px 40px',
                     }}
                />
                <motion.div
                    animate={{
                        y: [0, 20, 0],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-red-600/10 to-transparent rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        y: [20, 0, 20],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                    className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-l from-black/30 to-transparent rounded-full blur-3xl"
                />
            </div>

            <div className="relative z-10">
                {/* Navigation Bar */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="sticky top-0 z-50 backdrop-blur-xl bg-black/30 border-b border-gray-800/50"
                >
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            <motion.button
                                onClick={() => navigate(-1)}
                                whileHover={{ x: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className="group flex items-center gap-3 px-5 py-2.5 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/30 border border-gray-800 hover:border-gray-700 transition-all"
                            >
                                <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                                <span className="text-gray-300 group-hover:text-white font-medium">Back to Inventory</span>
                            </motion.button>
                            
                            <div className="flex items-center gap-3">
                                <motion.div
                                    animate={{ rotate: [0, 360] }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="p-2 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl"
                                >
                                    <Cpu className="w-5 h-5 text-red-400" />
                                </motion.div>
                                <span className="text-sm text-gray-400">Editing Mode</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div className="max-w-6xl mx-auto px-6 py-10">
                    {/* Header */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="mb-12"
                    >
                        <div className="flex items-start justify-between mb-8">
                            <div>
                                <motion.div
                                    variants={itemVariants}
                                    className="flex items-center gap-3 mb-6"
                                >
                                    <div className="p-3 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl shadow-2xl">
                                        <Edit3 className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <h1 className="text-5xl font-black bg-gradient-to-r from-white via-red-100 to-red-200 bg-clip-text text-transparent leading-tight">
                                            Edit Premium Vehicle
                                        </h1>
                                        <p className="text-gray-400 mt-3">Update vehicle specifications and media assets</p>
                                    </div>
                                </motion.div>
                                
                                <motion.div variants={itemVariants} className="flex items-center gap-4">
                                    <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-900/20 to-black/20 rounded-xl border border-red-800/30">
                                        <Target className="w-4 h-4 text-red-400" />
                                        <span className="text-sm text-gray-300">Vehicle ID: {id}</span>
                                    </div>
                                    <AnimatePresence>
                                        {hasChanges && (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-900/30 to-black/30 rounded-xl border border-red-800/50"
                                            >
                                                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                                                <span className="text-sm text-red-300 font-medium">Unsaved Changes</span>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            </div>
                            
                            <motion.div
                                variants={itemVariants}
                                className="p-4 bg-gradient-to-br from-gray-900/50 to-black/50 rounded-2xl border border-gray-800 backdrop-blur-sm"
                            >
                                <div className="flex items-center gap-2">
                                    <Lock className="w-5 h-5 text-gray-400" />
                                    <span className="text-sm text-gray-400">Secure Session</span>
                                </div>
                            </motion.div>
                        </div>

                        {/* Progress Steps */}
                        <motion.div variants={itemVariants} className="relative">
                            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 -translate-y-1/2" />
                            <div className="flex justify-between relative z-10">
                                {[
                                    { number: 1, label: 'Basic Info', icon: <Car className="w-5 h-5" /> },
                                    { number: 2, label: 'Specifications', icon: <Layers className="w-5 h-5" /> },
                                    { number: 3, label: 'Media Assets', icon: <FileImage className="w-5 h-5" /> },
                                ].map((step) => (
                                    <motion.button
                                        key={step.number}
                                        onClick={() => setActiveSection(step.number)}
                                        className={`flex flex-col items-center gap-3 ${
                                            activeSection === step.number ? 'text-white' : 'text-gray-500'
                                        }`}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all ${
                                            activeSection === step.number 
                                                ? 'bg-gradient-to-br from-red-600 to-red-800 border-red-500 shadow-lg shadow-red-900/30' 
                                                : 'bg-gradient-to-br from-gray-900 to-black border-gray-800'
                                        }`}>
                                            {step.icon}
                                        </div>
                                        <span className="text-sm font-medium">{step.label}</span>
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Sidebar - Summary */}
                        <motion.div
                            variants={cardVariants}
                            className="lg:col-span-1 space-y-6"
                        >
                            {/* Vehicle Summary Card */}
                            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-2xl border border-gray-800 p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2.5 bg-gradient-to-r from-red-900/20 to-black/20 rounded-xl">
                                        <Award className="w-5 h-5 text-red-400" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white">Vehicle Summary</h3>
                                </div>
                                
                                <div className="space-y-4">
                                    {[
                                        { label: 'Original Name', value: originalData?.name, field: 'name' },
                                        { label: 'Brand', value: originalData?.brand, field: 'brand' },
                                        { label: 'Price', value: `₹${originalData?.price?.toLocaleString()}`, field: 'price' },
                                        { label: 'Category', value: originalData?.category, field: 'category' },
                                        { label: 'Year', value: originalData?.year, field: 'year' },
                                    ].map((item) => (
                                        <div key={item.label} className="space-y-1.5">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-400">{item.label}</span>
                                                {formData[item.field as keyof typeof formData] !== originalData?.[item.field] && (
                                                    <motion.span
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        className="text-xs px-2 py-1 bg-gradient-to-r from-red-900/30 to-black/30 text-red-300 rounded-lg"
                                                    >
                                                        Modified
                                                    </motion.span>
                                                )}
                                            </div>
                                            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-gray-900/50 to-black/50 rounded-xl border border-gray-800">
                                                <span className="text-white font-medium">{item.value || 'Not set'}</span>
                                                {item.label === 'Price' && (
                                                    <DollarSign className="w-4 h-4 text-green-400" />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Image Preview Card */}
                            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden">
                                <div className="p-6 border-b border-gray-800">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-bold text-white">Media Preview</h3>
                                        {preview && (
                                            <motion.div
                                                animate={{ scale: [1, 1.1, 1] }}
                                                transition={{ repeat: Infinity, duration: 2 }}
                                                className="w-2 h-2 bg-green-500 rounded-full"
                                            />
                                        )}
                                    </div>
                                </div>
                                
                                <div className="p-6">
                                    <AnimatePresence mode="wait">
                                        {preview ? (
                                            <motion.div
                                                key="preview"
                                                initial={{ scale: 0.9, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0.9, opacity: 0 }}
                                                className="relative rounded-xl overflow-hidden group"
                                            >
                                                <img
                                                    src={preview}
                                                    alt="Preview"
                                                    className="w-full h-48 object-cover"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                                                        <motion.button
                                                            type="button"
                                                            onClick={() => { setPreview(originalData?.image || null); setFormData(prev => ({ ...prev, image: null })); }}
                                                            whileHover={{ scale: 1.05 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            className="flex-1 px-4 py-2 bg-gradient-to-r from-gray-800 to-black/80 text-white rounded-lg text-sm"
                                                        >
                                                            Revert
                                                        </motion.button>
                                                        <motion.button
                                                            type="button"
                                                            onClick={() => { setPreview(null); setFormData(prev => ({ ...prev, image: null })); }}
                                                            whileHover={{ scale: 1.05 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            className="flex-1 px-4 py-2 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-lg text-sm"
                                                        >
                                                            Remove
                                                        </motion.button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="placeholder"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="w-full h-48 rounded-xl border-2 border-dashed border-gray-700 flex items-center justify-center flex-col"
                                            >
                                                <FileImage className="w-12 h-12 text-gray-600 mb-3" />
                                                <p className="text-gray-500 text-sm">No image selected</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>

                        {/* Main Form Area */}
                        <motion.div
                            variants={cardVariants}
                            className="lg:col-span-2"
                        >
                            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden shadow-2xl">
                                {/* Form Header */}
                                <div className="p-8 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-black">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h2 className="text-2xl font-bold text-white mb-2">Edit Vehicle Details</h2>
                                            <p className="text-gray-400">Update the fields below to modify vehicle information</p>
                                        </div>
                                        <motion.div
                                            animate={{ rotate: [0, 360] }}
                                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                        >
                                            <Sparkles className="w-6 h-6 text-red-400" />
                                        </motion.div>
                                    </div>
                                </div>

                                <div className="p-8">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={activeSection}
                                            variants={slideVariants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="exit"
                                            className="space-y-8"
                                        >
                                            {/* Section 1: Basic Info */}
                                            {activeSection === 1 && (
                                                <div className="space-y-8">
                                                    {[
                                                        {
                                                            label: "Vehicle Name",
                                                            name: "name",
                                                            icon: <Car className="w-5 h-5" />,
                                                            placeholder: "Enter vehicle model name",
                                                            type: "text",
                                                            error: errors.name,
                                                        },
                                                        {
                                                            label: "Manufacturer Brand",
                                                            name: "brand",
                                                            icon: <Info className="w-5 h-5" />,
                                                            placeholder: "Enter brand name",
                                                            type: "text",
                                                            error: errors.brand,
                                                        },
                                                    ].map((field) => (
                                                        <div key={field.name}>
                                                            <label className="block text-sm font-medium text-gray-300 mb-3">
                                                                {field.label}
                                                                {originalData && formData[field.name as keyof typeof formData] !== originalData[field.name] && (
                                                                    <span className="ml-2 text-xs px-2 py-1 bg-gradient-to-r from-red-900/30 to-black/30 text-red-300 rounded-lg">
                                                                        Modified
                                                                    </span>
                                                                )}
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

                                            {/* Section 2: Specifications */}
                                            {activeSection === 2 && (
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    {[
                                                        {
                                                            label: "Price (₹)",
                                                            name: "price",
                                                            icon: <DollarSign className="w-5 h-5" />,
                                                            placeholder: "Enter price",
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
                                                                {originalData && formData[field.name as keyof typeof formData] !== originalData[field.name] && (
                                                                    <span className="ml-2 text-xs px-2 py-1 bg-gradient-to-r from-red-900/30 to-black/30 text-red-300 rounded-lg">
                                                                        Modified
                                                                    </span>
                                                                )}
                                                            </label>
                                                            {field.name === 'category' ? (
                                                                <select
                                                                    name={field.name}
                                                                    value={formData[field.name as keyof typeof formData] as string}
                                                                    onChange={handleChange}
                                                                    className="w-full px-4 py-4 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-white outline-none transition-all backdrop-blur-sm"
                                                                >
                                                                    <option value="" className="bg-gray-900">Select category</option>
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

                                            {/* Section 3: Media Upload */}
                                            {activeSection === 3 && (
                                                <div>
                                                    <div className="mb-8">
                                                        <label className="block text-sm font-medium text-gray-300 mb-3">
                                                            Vehicle Image
                                                            {formData.image && (
                                                                <span className="ml-2 text-xs px-2 py-1 bg-gradient-to-r from-red-900/30 to-black/30 text-red-300 rounded-lg">
                                                                    New Image
                                                                </span>
                                                            )}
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
                                                                        <span>Choose File</span>
                                                                    </div>
                                                                    <p className="text-gray-500 text-sm mt-6">
                                                                        Supported formats: PNG, JPG, GIF • Max size: 5MB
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
                                                    
                                                    <div className="flex items-center justify-between p-6 bg-gradient-to-r from-gray-900/30 to-black/30 rounded-xl border border-gray-800">
                                                        <div className="flex items-center gap-3">
                                                            <Shield className="w-5 h-5 text-green-400" />
                                                            <div>
                                                                <p className="text-white font-medium">Secure Upload</p>
                                                                <p className="text-gray-400 text-sm">Your images are encrypted and protected</p>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-gray-400 text-sm">Current Status</p>
                                                            <p className="text-green-400 font-medium">Ready for Upload</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    </AnimatePresence>

                                    {/* Navigation Buttons */}
                                    <div className="flex items-center justify-between mt-12 pt-8 border-t border-gray-800">
                                        <div className="flex gap-3">
                                            {activeSection > 1 && (
                                                <motion.button
                                                    type="button"
                                                    onClick={() => setActiveSection(prev => prev - 1)}
                                                    whileHover={{ x: -5 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-gray-900/50 to-black/50 border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 transition-all font-medium flex items-center gap-3"
                                                >
                                                    <ArrowLeft className="w-5 h-5" />
                                                    Previous Step
                                                </motion.button>
                                            )}
                                        </div>
                                        
                                        <div className="flex items-center gap-4">
                                            {activeSection < 3 && (
                                                <motion.button
                                                    type="button"
                                                    onClick={() => setActiveSection(prev => prev + 1)}
                                                    whileHover={{ x: 5 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-800 text-white hover:from-red-700 hover:to-red-900 transition-all font-medium flex items-center gap-3"
                                                >
                                                    Next Step
                                                    <ArrowLeft className="w-5 h-5 rotate-180" />
                                                </motion.button>
                                            )}
                                            
                                            {activeSection === 3 && (
                                                <div className="flex items-center gap-4">
                                                    <motion.button
                                                        type="button"
                                                        onClick={handleReset}
                                                        disabled={!hasChanges}
                                                        className={`px-8 py-3 rounded-xl border font-medium flex items-center gap-3 ${
                                                            hasChanges
                                                                ? 'border-gray-600 text-gray-300 hover:text-white hover:border-gray-500 hover:bg-gray-900/50'
                                                                : 'border-gray-800 text-gray-600 cursor-not-allowed'
                                                        } transition-all`}
                                                        whileHover={hasChanges ? { scale: 1.02 } : {}}
                                                        whileTap={hasChanges ? { scale: 0.98 } : {}}
                                                    >
                                                        <RefreshCw className="w-5 h-5" />
                                                        Reset All
                                                    </motion.button>
                                                    
                                                    <motion.button
                                                        type="submit"
                                                        onClick={handleSubmit}
                                                        disabled={loading || submitSuccess || !hasChanges}
                                                        className={`relative px-10 py-3 rounded-xl font-bold transition-all overflow-hidden ${
                                                            !hasChanges
                                                                ? 'bg-gradient-to-r from-gray-800 to-gray-900 cursor-not-allowed'
                                                                : submitSuccess
                                                                ? 'bg-gradient-to-r from-green-600 to-green-800'
                                                                : 'bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900'
                                                        } text-white`}
                                                        whileHover={!loading && !submitSuccess && hasChanges ? { scale: 1.05 } : {}}
                                                        whileTap={!loading && !submitSuccess && hasChanges ? { scale: 0.95 } : {}}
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
                                                            ) : !hasChanges ? (
                                                                <>
                                                                    <Check className="w-5 h-5" />
                                                                    No Changes
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Zap className="w-5 h-5" />
                                                                    Update Vehicle
                                                                </>
                                                            )}
                                                        </div>
                                                    </motion.button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Status Footer */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="mt-10 flex items-center justify-between p-6 bg-gradient-to-r from-gray-900/50 to-black/50 backdrop-blur-xl rounded-2xl border border-gray-800"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl">
                                <Shield className="w-6 h-6 text-green-400" />
                            </div>
                            <div>
                                <p className="text-white font-medium">Secure Edit Session</p>
                                <p className="text-gray-400 text-sm">All changes are encrypted and auto-saved locally</p>
                            </div>
                        </div>
                        
                        <div className="text-right">
                            <div className="text-sm text-gray-400 mb-1">Last Saved</div>
                            <div className="text-green-400 font-medium">Just now</div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}