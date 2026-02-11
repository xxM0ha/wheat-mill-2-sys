import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Plus, Trash2, Wheat, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useWheatBreak } from '../context/WheatBreakContext';

export default function WBShipmentEntry() {
    const navigate = useNavigate();
    const { shipments, addShipment, removeShipment, totalQuantity, averagePrice, loading } = useWheatBreak();

    const [newQuantity, setNewQuantity] = useState<string>('');
    const [newPrice, setNewPrice] = useState<string>('');
    const [saving, setSaving] = useState(false);

    const handleAddShipment = async () => {
        const quantity = parseFloat(newQuantity);
        const price = parseFloat(newPrice);

        if (isNaN(quantity) || isNaN(price) || quantity <= 0 || price < 0) {
            return;
        }

        try {
            setSaving(true);
            await addShipment(quantity, price);
            setNewQuantity('');
            setNewPrice('');
        } catch (error) {
            console.error('Failed to add shipment:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleRemoveShipment = async (id: number) => {
        try {
            await removeShipment(id);
        } catch (error) {
            console.error('Failed to remove shipment:', error);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleAddShipment();
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-wheat-50 via-white to-gold-50 flex items-center justify-center">
                <div className="text-wheat-600 text-lg">جاري التحميل...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-wheat-50 via-white to-gold-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => navigate('/wheat-break-feasibility')}
                            className="flex items-center gap-2 text-wheat-700 hover:text-wheat-900 transition-colors"
                        >
                            <ArrowRight className="w-5 h-5" />
                            <span>العودة</span>
                        </button>
                        <h1 className="text-xl sm:text-2xl font-bold text-wheat-900">
                            إدخال شحنات كسر الحنطة
                        </h1>
                        <div className="w-16" />
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6">
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white rounded-2xl shadow-lg p-6"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-gradient-to-br from-gold-500 to-gold-700 rounded-xl">
                            <Wheat className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="text-xl font-bold text-wheat-900">إدخال شحنات كسر الحنطة</h2>
                    </div>

                    {/* Entry Form */}
                    <div className="flex flex-wrap gap-4 mb-6">
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-wheat-700 mb-2">
                                الكمية (طن)
                            </label>
                            <input
                                type="number"
                                value={newQuantity}
                                onChange={(e) => setNewQuantity(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="أدخل الكمية"
                                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-wheat-700 mb-2">
                                سعر الكسر (IQD)
                            </label>
                            <input
                                type="number"
                                value={newPrice}
                                onChange={(e) => setNewPrice(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="أدخل سعر الكسر"
                                min="0"
                                step="1"
                                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={handleAddShipment}
                                disabled={saving}
                                className="px-6 py-3 bg-gradient-to-r from-gold-600 to-gold-700 text-white rounded-xl hover:from-gold-700 hover:to-gold-800 transition-all shadow-md hover:shadow-lg flex items-center gap-2 disabled:opacity-50"
                            >
                                <Plus className="w-5 h-5" />
                                <span>{saving ? 'جاري الحفظ...' : 'إضافة'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Shipments Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gradient-to-r from-gold-100 to-wheat-100">
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800 rounded-tr-xl">
                                        #
                                    </th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">
                                        الكمية (طن)
                                    </th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">
                                        سعر الكسر (IQD)
                                    </th>
                                    <th className="px-4 py-3 text-center text-sm font-semibold text-wheat-800 rounded-tl-xl">
                                        إجراءات
                                    </th>
                                </tr>
                                {shipments.length > 0 && (
                                    <tr className="bg-gold-600 text-white">
                                        <th colSpan={2} className="px-4 py-2 text-right text-sm font-medium">
                                            إجمالي الكمية: {totalQuantity.toLocaleString('en-US')} طن
                                        </th>
                                        <th colSpan={2} className="px-4 py-2 text-right text-sm font-medium">
                                            <div className="flex items-center gap-2">
                                                <DollarSign className="w-4 h-4" />
                                                <span>معدل سعر الكسر: {averagePrice.toLocaleString('en-US', { maximumFractionDigits: 0 })} IQD</span>
                                            </div>
                                        </th>
                                    </tr>
                                )}
                            </thead>
                            <tbody>
                                {shipments.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-8 text-center text-wheat-500">
                                            لا توجد شحنات مضافة. قم بإضافة شحنة جديدة.
                                        </td>
                                    </tr>
                                ) : (
                                    shipments.map((shipment, index) => (
                                        <motion.tr
                                            key={shipment.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            className="border-b border-wheat-100 hover:bg-wheat-50 transition-colors"
                                        >
                                            <td className="px-4 py-3 text-wheat-700">{index + 1}</td>
                                            <td className="px-4 py-3 text-wheat-900 font-medium">
                                                {shipment.quantity.toLocaleString('en-US')}
                                            </td>
                                            <td className="px-4 py-3 text-wheat-900">
                                                {shipment.price.toLocaleString('en-US')} IQD
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <button
                                                    onClick={() => handleRemoveShipment(shipment.id)}
                                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.section>
            </main>
        </div>
    );
}
