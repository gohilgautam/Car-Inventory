import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, X, Edit, Trash2, Calendar, Tag, DollarSign, Car as CarIcon } from 'lucide-react';
import { getCars, removeCar } from '../services/api';
import type { Car } from '../Types/types';
import toast from 'react-hot-toast';

export default function ViewCars() {
    const [cars, setCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCar, setSelectedCar] = useState<Car | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const fetchCars = async () => {
        try {
            setLoading(true);
            const data = await getCars();
            setCars(data);
        } catch (error) {
            toast.error('Failed to load cars');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCars();
    }, []);

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this car? This action cannot be undone.')) {
            try {
                await removeCar(id);
                toast.success('Car deleted successfully');
                setCars(cars.filter(c => c._id !== id && c.id !== id));
                setSelectedCar(null);
            } catch (error) {
                toast.error('Failed to delete car');
            }
        }
    };

    const filteredCars = cars.filter(car =>
        car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-20 left-10 w-72 h-72 bg-red-200/50 blur-3xl floaty" />
                <div className="absolute -bottom-10 right-10 w-72 h-72 bg-gray-200/60 blur-3xl floaty" />
            </div>
            {/* Header and Search */}
            <div className="max-w-7xl mx-auto mb-10 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Inventory Garage</h1>
                        <p className="text-gray-500 mt-1">Manage and view all vehicles in your showroom</p>
                    </div>

                    <div className="w-full md:w-auto relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search cars by name or brand..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full md:w-96 pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition shadow-sm bg-white/80 backdrop-blur"
                        />
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="max-w-7xl mx-auto relative z-10">
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
                    </div>
                ) : filteredCars.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100 glass-panel">
                        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                            <CarIcon className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No cars found</h3>
                        <p className="text-gray-500">Try adjusting your search or add a new car.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredCars.map((car) => (
                            <div
                                key={car._id || car.id}
                                onClick={() => setSelectedCar(car)}
                                className="group bg-white/90 glass-panel rounded-2xl shadow-sm hover:shadow-2xl hover:shadow-red-500/10 transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 glow-border hover:-translate-y-1"
                            >
                                <div className="relative h-48 overflow-hidden bg-gray-200">
                                    {car.image ? (
                                        <img
                                            src={car.image}
                                            alt={car.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-gray-400">
                                            <CarIcon className="w-12 h-12" />
                                        </div>
                                    )}
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold text-gray-800 shadow-sm border border-red-100">
                                        {car.category}
                                    </div>
                                </div>

                                <div className="p-5">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className="text-sm text-red-600 font-semibold">{car.brand}</p>
                                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-700 transition-colors">{car.name}</h3>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mt-4 text-gray-500">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar className="w-4 h-4" />
                                            <span className="text-sm">{car.year}</span>
                                        </div>
                                        <div className="text-lg font-bold text-gray-900">
                                            ₹ {Number(car.price).toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modal Detail View */}
            {selectedCar && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                        onClick={() => setSelectedCar(null)}
                    />

                    <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <button
                            onClick={() => setSelectedCar(null)}
                            className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="relative h-72 bg-gray-100">
                            {selectedCar.image ? (
                                <img
                                    src={selectedCar.image}
                                    alt={selectedCar.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-400">
                                    <CarIcon className="w-20 h-20" />
                                </div>
                            )}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                                <p className="text-red-400 text-sm font-bold tracking-wider uppercase mb-1">{selectedCar.brand}</p>
                                <h2 className="text-4xl font-bold text-white mb-2">{selectedCar.name}</h2>
                                <div className="flex items-center gap-3 text-white/90">
                                    <div className="px-3 py-1 bg-white/20 backdrop-blur rounded-lg text-sm">
                                        {selectedCar.year}
                                    </div>
                                    <div className="px-3 py-1 bg-white/20 backdrop-blur rounded-lg text-sm">
                                        {selectedCar.category}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <p className="text-gray-500 text-sm mb-1">Price</p>
                                    <p className="text-3xl font-bold text-red-600">₹ {Number(selectedCar.price).toLocaleString()}</p>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => {
                                            navigate(`/edit-car/${selectedCar._id || selectedCar.id}`);
                                            setSelectedCar(null);
                                        }}
                                        className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition font-medium hover:-translate-y-0.5 shadow-lg"
                                    >
                                        <Edit className="w-4 h-4" />
                                        Update
                                    </button>
                                    <button
                                        onClick={() => handleDelete(selectedCar._id || selectedCar.id!)}
                                        className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition font-medium hover:-translate-y-0.5"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        Delete
                                    </button>
                                </div>
                            </div>

                            <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                                <h4 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
                                    <Tag className="w-4 h-4" />
                                    Vehicle Details
                                </h4>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="text-gray-500">ID:</span>
                                        <span className="ml-2 font-mono text-gray-700">{selectedCar._id || selectedCar.id}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-500">Category:</span>
                                        <span className="ml-2 text-gray-700">{selectedCar.category}</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
