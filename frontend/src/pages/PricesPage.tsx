import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, DollarSign, TrendingUp, Save, Package, Printer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFeasibility } from '../context/FeasibilityContext';
import { openPrintWindow } from '../utils/printUtils';

export default function PricesPage() {
    const navigate = useNavigate();
    const { hydroponicResults, priceData, setPriceData, savePriceData, loading } = useFeasibility();

    const [saving, setSaving] = useState(false);

    // Use editable bags per ton from price data
    const bagsPerTon = priceData.bagsPerTon || 20;

    // Convert quantities from tons to bags
    const flourBags = useMemo(() =>
        (hydroponicResults?.flourQuantity || 0) * bagsPerTon,
        [hydroponicResults?.flourQuantity, bagsPerTon]
    );

    const branBags = useMemo(() =>
        (hydroponicResults?.branQuantity || 0) * bagsPerTon,
        [hydroponicResults?.branQuantity, bagsPerTon]
    );

    const impuritiesBags = useMemo(() =>
        (hydroponicResults?.impuritiesQuantity || 0) * bagsPerTon,
        [hydroponicResults?.impuritiesQuantity, bagsPerTon]
    );

    const totalBags = useMemo(() =>
        (hydroponicResults?.adjustedTotal || 0) * bagsPerTon,
        [hydroponicResults?.adjustedTotal, bagsPerTon]
    );

    // Calculate total values for each item (bags × price per bag)
    const flourTotal = useMemo(() =>
        flourBags * priceData.flourPrice,
        [flourBags, priceData.flourPrice]
    );

    const branTotal = useMemo(() =>
        branBags * priceData.branPrice,
        [branBags, priceData.branPrice]
    );

    const impuritiesTotal = useMemo(() =>
        impuritiesBags * priceData.impuritiesPrice,
        [impuritiesBags, priceData.impuritiesPrice]
    );

    const totalValue = useMemo(() =>
        flourTotal + branTotal + impuritiesTotal,
        [flourTotal, branTotal, impuritiesTotal]
    );

    const handleSave = async () => {
        try {
            setSaving(true);
            await savePriceData();
        } catch (error) {
            console.error('Failed to save price data:', error);
        } finally {
            setSaving(false);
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
                            onClick={() => navigate('/zero-flour-feasibility')}
                            className="flex items-center gap-2 text-wheat-700 hover:text-wheat-900 transition-colors"
                        >
                            <ArrowRight className="w-5 h-5" />
                            <span>العودة</span>
                        </button>
                        <h1 className="text-xl sm:text-2xl font-bold text-wheat-900">
                            الأسعار والتكاليف
                        </h1>
                        <button
                            onClick={() => {
                                if (!hydroponicResults) return;
                                openPrintWindow({
                                    title: 'الأسعار والتكاليف',
                                    subtitle: 'جدول الأسعار والقيم الإجمالية',
                                    accentColor: 'gold',
                                    columns: [
                                        { header: 'المكون', key: 'component' },
                                        { header: 'عدد الأكياس', key: 'bags', align: 'center' },
                                        { header: 'النسبة (%)', key: 'percentage', align: 'center' },
                                        { header: 'السعر (IQD/كيس)', key: 'price', align: 'center' },
                                        { header: 'القيمة الإجمالية (IQD)', key: 'total', align: 'center' },
                                    ],
                                    data: [
                                        { component: 'الطحين', bags: Math.round(flourBags).toLocaleString('en-US'), percentage: hydroponicResults.flourPercentage.toFixed(2) + '%', price: priceData.flourPrice.toLocaleString('en-US'), total: flourTotal.toLocaleString('en-US') },
                                        { component: 'النخالة', bags: Math.round(branBags).toLocaleString('en-US'), percentage: hydroponicResults.branPercentage.toFixed(2) + '%', price: priceData.branPrice.toLocaleString('en-US'), total: branTotal.toLocaleString('en-US') },
                                        { component: 'الشوائب', bags: Math.round(impuritiesBags).toLocaleString('en-US'), percentage: hydroponicResults.impuritiesPercentage.toFixed(2) + '%', price: priceData.impuritiesPrice.toLocaleString('en-US'), total: impuritiesTotal.toLocaleString('en-US') },
                                    ],
                                    summaryCards: [
                                        { label: 'الطحين', value: flourTotal.toLocaleString('en-US') + ' IQD' },
                                        { label: 'النخالة', value: branTotal.toLocaleString('en-US') + ' IQD' },
                                        { label: 'الشوائب', value: impuritiesTotal.toLocaleString('en-US') + ' IQD' },
                                        { label: 'القيمة الإجمالية', value: totalValue.toLocaleString('en-US') + ' IQD', color: 'highlight' },
                                    ],
                                    footerTotals: [
                                        { label: 'المجموع الكلي', value: '' },
                                        { label: '', value: Math.round(totalBags).toLocaleString('en-US') + ' كيس' },
                                        { label: '', value: '100%' },
                                        { label: '', value: '—' },
                                        { label: '', value: totalValue.toLocaleString('en-US') + ' IQD' },
                                    ],
                                });
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gold-600 to-gold-700 text-white rounded-xl hover:from-gold-700 hover:to-gold-800 transition-all shadow-md text-sm"
                        >
                            <Printer className="w-4 h-4" />
                            <span>طباعة</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 space-y-6">
                {/* Show message if no data */}
                {!hydroponicResults && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center"
                    >
                        <p className="text-yellow-800 text-lg">
                            لا توجد بيانات متاحة. يرجى إدخال شحنات الحنطة وبيانات النتائج أولاً.
                        </p>
                    </motion.div>
                )}

                {hydroponicResults && (
                    <>
                        {/* Price Input Section */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white rounded-2xl shadow-lg p-6"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 bg-gradient-to-br from-gold-500 to-gold-700 rounded-xl">
                                        <DollarSign className="w-6 h-6 text-white" />
                                    </div>
                                    <h2 className="text-xl font-bold text-wheat-900">إدخال الأسعار</h2>
                                </div>
                                <button
                                    onClick={handleSave}
                                    disabled={saving}
                                    className="px-5 py-2.5 bg-gradient-to-r from-wheat-600 to-wheat-700 text-white rounded-xl hover:from-wheat-700 hover:to-wheat-800 transition-all shadow-md hover:shadow-lg flex items-center gap-2 disabled:opacity-50"
                                >
                                    <Save className="w-4 h-4" />
                                    <span>{saving ? 'جاري الحفظ...' : 'حفظ'}</span>
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                                {/* Bags per Ton - Editable */}
                                <div className="sm:col-span-4 mb-2">
                                    <label className="block text-sm font-medium text-wheat-700 mb-2">
                                        <div className="flex items-center gap-2">
                                            <Package className="w-4 h-4" />
                                            <span>عدد الأكياس في الطن</span>
                                        </div>
                                    </label>
                                    <input
                                        type="number"
                                        value={priceData.bagsPerTon || ''}
                                        onChange={(e) => setPriceData({ ...priceData, bagsPerTon: parseFloat(e.target.value) || 0 })}
                                        placeholder="20"
                                        min="1"
                                        step="1"
                                        className="w-full sm:w-48 px-4 py-3 border-2 border-gold-300 bg-gold-50 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all font-bold text-wheat-900"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-wheat-700 mb-2">
                                        <div className="flex items-center gap-2">
                                            <Package className="w-4 h-4" />
                                            <span>سعر كيس الطحين (IQD)</span>
                                        </div>
                                    </label>
                                    <input
                                        type="number"
                                        value={priceData.flourPrice || ''}
                                        onChange={(e) => setPriceData({ ...priceData, flourPrice: parseFloat(e.target.value) || 0 })}
                                        placeholder="0"
                                        min="0"
                                        step="1"
                                        className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-wheat-700 mb-2">
                                        <div className="flex items-center gap-2">
                                            <Package className="w-4 h-4" />
                                            <span>سعر كيس النخالة (IQD)</span>
                                        </div>
                                    </label>
                                    <input
                                        type="number"
                                        value={priceData.branPrice || ''}
                                        onChange={(e) => setPriceData({ ...priceData, branPrice: parseFloat(e.target.value) || 0 })}
                                        placeholder="0"
                                        min="0"
                                        step="1"
                                        className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-wheat-700 mb-2">
                                        <div className="flex items-center gap-2">
                                            <Package className="w-4 h-4" />
                                            <span>سعر كيس الشوائب (IQD)</span>
                                        </div>
                                    </label>
                                    <input
                                        type="number"
                                        value={priceData.impuritiesPrice || ''}
                                        onChange={(e) => setPriceData({ ...priceData, impuritiesPrice: parseFloat(e.target.value) || 0 })}
                                        placeholder="0"
                                        min="0"
                                        step="1"
                                        className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                                    />
                                </div>
                            </div>
                        </motion.section>

                        {/* Summary Statistics */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                        >
                            {/* Flour Summary */}
                            <div className="bg-white rounded-xl p-5 shadow-md border-t-4 border-gold-500">
                                <div className="text-sm text-wheat-600 mb-1">الطحين</div>
                                <div className="text-2xl font-bold text-wheat-900 mb-1">
                                    {flourTotal.toLocaleString('en-US')}
                                </div>
                                <div className="text-sm text-gold-600 font-medium">IQD</div>
                                <div className="text-xs text-wheat-500 mt-1">{Math.round(flourBags).toLocaleString('en-US')} كيس</div>
                            </div>

                            {/* Bran Summary */}
                            <div className="bg-white rounded-xl p-5 shadow-md border-t-4 border-amber-500">
                                <div className="text-sm text-wheat-600 mb-1">النخالة</div>
                                <div className="text-2xl font-bold text-wheat-900 mb-1">
                                    {branTotal.toLocaleString('en-US')}
                                </div>
                                <div className="text-sm text-amber-600 font-medium">IQD</div>
                                <div className="text-xs text-wheat-500 mt-1">{Math.round(branBags).toLocaleString('en-US')} كيس</div>
                            </div>

                            {/* Impurities Summary */}
                            <div className="bg-white rounded-xl p-5 shadow-md border-t-4 border-red-500">
                                <div className="text-sm text-wheat-600 mb-1">الشوائب</div>
                                <div className="text-2xl font-bold text-wheat-900 mb-1">
                                    {impuritiesTotal.toLocaleString('en-US')}
                                </div>
                                <div className="text-sm text-red-600 font-medium">IQD</div>
                                <div className="text-xs text-wheat-500 mt-1">{Math.round(impuritiesBags).toLocaleString('en-US')} كيس</div>
                            </div>

                            {/* Total Value */}
                            <div className="bg-gradient-to-br from-wheat-600 to-gold-700 rounded-xl p-5 shadow-lg text-white">
                                <div className="flex items-center gap-2 mb-1">
                                    <TrendingUp className="w-4 h-4" />
                                    <div className="text-sm">القيمة الإجمالية</div>
                                </div>
                                <div className="text-2xl font-bold mb-1">
                                    {totalValue.toLocaleString('en-US')}
                                </div>
                                <div className="text-sm font-medium">IQD</div>
                                <div className="text-xs mt-1 opacity-80">{Math.round(totalBags).toLocaleString('en-US')} كيس إجمالي</div>
                            </div>
                        </motion.section>

                        {/* Detailed Table */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white rounded-2xl shadow-lg p-6"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-gradient-to-br from-wheat-500 to-wheat-700 rounded-xl">
                                    <DollarSign className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-xl font-bold text-wheat-900">جدول التفاصيل</h2>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gradient-to-r from-wheat-100 to-gold-100">
                                            <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800 rounded-tr-xl">
                                                المكون
                                            </th>
                                            <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">
                                                عدد الأكياس
                                            </th>
                                            <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">
                                                النسبة (%)
                                            </th>
                                            <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">
                                                السعر (IQD/كيس)
                                            </th>
                                            <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800 rounded-tl-xl">
                                                القيمة الإجمالية (IQD)
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b border-wheat-100 hover:bg-wheat-50 transition-colors">
                                            <td className="px-4 py-3 text-wheat-900 font-medium">الطحين</td>
                                            <td className="px-4 py-3 text-wheat-900">{Math.round(flourBags).toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 text-wheat-900">{hydroponicResults.flourPercentage.toFixed(2)}%</td>
                                            <td className="px-4 py-3 text-wheat-900">{priceData.flourPrice.toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 text-gold-700 font-semibold">{flourTotal.toLocaleString('en-US')}</td>
                                        </tr>
                                        <tr className="border-b border-wheat-100 hover:bg-wheat-50 transition-colors">
                                            <td className="px-4 py-3 text-wheat-900 font-medium">النخالة</td>
                                            <td className="px-4 py-3 text-wheat-900">{Math.round(branBags).toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 text-wheat-900">{hydroponicResults.branPercentage.toFixed(2)}%</td>
                                            <td className="px-4 py-3 text-wheat-900">{priceData.branPrice.toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 text-amber-700 font-semibold">{branTotal.toLocaleString('en-US')}</td>
                                        </tr>
                                        <tr className="border-b border-wheat-100 hover:bg-wheat-50 transition-colors">
                                            <td className="px-4 py-3 text-wheat-900 font-medium">الشوائب</td>
                                            <td className="px-4 py-3 text-wheat-900">{Math.round(impuritiesBags).toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 text-wheat-900">{hydroponicResults.impuritiesPercentage.toFixed(2)}%</td>
                                            <td className="px-4 py-3 text-wheat-900">{priceData.impuritiesPrice.toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 text-red-700 font-semibold">{impuritiesTotal.toLocaleString('en-US')}</td>
                                        </tr>
                                        <tr className="bg-wheat-600 text-white font-bold">
                                            <td className="px-4 py-3 rounded-br-xl">المجموع الكلي</td>
                                            <td className="px-4 py-3">{Math.round(totalBags).toLocaleString('en-US')} كيس</td>
                                            <td className="px-4 py-3">100%</td>
                                            <td className="px-4 py-3">—</td>
                                            <td className="px-4 py-3 rounded-bl-xl">
                                                {totalValue.toLocaleString('en-US')} IQD
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </motion.section>

                        {/* Info Note */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="bg-gold-50 border border-gold-200 rounded-xl p-4"
                        >
                            <p className="text-wheat-800 text-sm text-right">
                                <strong className="text-gold-700">ملاحظة:</strong> الكميات المعروضة بالأكياس (١ طن = {bagsPerTon} كيس). أدخل سعر الكيس الواحد لحساب القيمة الإجمالية لكل مكون.
                            </p>
                        </motion.div>
                    </>
                )}
            </main>
        </div>
    );
}
