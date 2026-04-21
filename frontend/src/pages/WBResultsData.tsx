import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FlaskConical, Save, Package, Printer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useWheatBreak } from '../context/WheatBreakContext';
import { openPrintWindow } from '../utils/printUtils';

export default function WBResultsData() {
    const navigate = useNavigate();
    const {
        resultData,
        setResultData,
        saveResultData,
        wbResults,
        loading,
    } = useWheatBreak();

    const [saving, setSaving] = useState(false);

    const impuritiesPercentage = useMemo(() => {
        return Math.max(0, 100 - resultData.wheatBreakPercentage);
    }, [resultData.wheatBreakPercentage]);

    const handleSave = async () => {
        try {
            setSaving(true);
            await saveResultData();
        } catch (error) {
            console.error('Failed to save result data:', error);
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
                            onClick={() => navigate('/wheat-break-feasibility')}
                            className="flex items-center gap-2 text-wheat-700 hover:text-wheat-900 transition-colors"
                        >
                            <ArrowRight className="w-5 h-5" />
                            <span>العودة</span>
                        </button>
                        <h1 className="text-xl sm:text-2xl font-bold text-wheat-900">
                            بيانات نتائج كسر الحنطة
                        </h1>
                        <button
                            onClick={() => {
                                const printData = wbResults ? [
                                    { component: 'كسر الحنطة', quantity: wbResults.wheatBreakQuantity.toFixed(2), percentage: wbResults.wheatBreakPercentage.toFixed(2) + '%' },
                                    { component: 'الشوائب', quantity: wbResults.impuritiesQuantity.toFixed(2), percentage: wbResults.impuritiesPercentage.toFixed(2) + '%' },
                                ] : [];
                                openPrintWindow({
                                    title: 'بيانات نتائج كسر الحنطة',
                                    subtitle: 'نتائج كسر الحنطة والنسب',
                                    accentColor: 'gold',
                                    columns: [
                                        { header: 'المكون', key: 'component' },
                                        { header: 'الكمية (طن)', key: 'quantity', align: 'center' },
                                        { header: 'النسبة (%)', key: 'percentage', align: 'center' },
                                    ],
                                    data: printData,
                                    summaryCards: [
                                        { label: 'نسبة كسر الحنطة', value: resultData.wheatBreakPercentage.toFixed(2) + '%' },
                                        { label: 'نسبة الشوائب', value: impuritiesPercentage.toFixed(2) + '%' },
                                    ],
                                    footerTotals: wbResults ? [
                                        { label: 'المجموع', value: '' },
                                        { label: '', value: wbResults.totalQuantity.toFixed(2) + ' طن' },
                                        { label: '', value: '100%' },
                                    ] : undefined,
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
                {/* Result Section */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white rounded-2xl shadow-lg p-6"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-gradient-to-br from-gold-500 to-gold-700 rounded-xl">
                                <FlaskConical className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-xl font-bold text-wheat-900">بيانات النتائج</h2>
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

                    {/* Result Inputs — Only wheat break % and auto-calculated impurities */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-wheat-700 mb-2">
                                نسبة كسر الحنطة (%)
                            </label>
                            <input
                                type="number"
                                value={resultData.wheatBreakPercentage || ''}
                                onChange={(e) => setResultData({ ...resultData, wheatBreakPercentage: parseFloat(e.target.value) || 0 })}
                                placeholder="0"
                                min="0"
                                max="100"
                                step="0.1"
                                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-wheat-700 mb-2">
                                نسبة الشوائب (%) - محسوبة تلقائياً
                            </label>
                            <div className="w-full px-4 py-3 bg-wheat-100 border border-wheat-200 rounded-xl text-wheat-700 font-medium">
                                {impuritiesPercentage.toFixed(2)}%
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Results Display */}
                {wbResults && (
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="bg-gradient-to-br from-gold-50 to-wheat-50 rounded-2xl shadow-lg p-6 border border-gold-200"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-gradient-to-br from-gold-500 to-wheat-600 rounded-xl">
                                <Package className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-xl font-bold text-wheat-900">نتائج كسر الحنطة</h2>
                        </div>

                        {/* Summary Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                            <div className="bg-white rounded-xl p-4 shadow-md border border-wheat-100">
                                <div className="text-sm text-wheat-600 mb-1">الكمية الإجمالية</div>
                                <div className="text-2xl font-bold text-wheat-900">
                                    {wbResults.totalQuantity.toFixed(2)}
                                </div>
                                <div className="text-sm text-wheat-500 flex items-center gap-1"><Package className="w-3 h-3" /> طن</div>
                            </div>
                            <div className="bg-white rounded-xl p-4 shadow-md border border-gold-100">
                                <div className="text-sm text-gold-600 mb-1">كمية كسر الحنطة</div>
                                <div className="text-2xl font-bold text-gold-700">
                                    {wbResults.wheatBreakQuantity.toFixed(2)}
                                </div>
                                <div className="text-sm text-gold-500 flex items-center gap-1"><Package className="w-3 h-3" /> طن ({wbResults.wheatBreakPercentage.toFixed(1)}%)</div>
                            </div>
                            <div className="bg-white rounded-xl p-4 shadow-md border border-red-100">
                                <div className="text-sm text-red-600 mb-1">كمية الشوائب</div>
                                <div className="text-2xl font-bold text-red-700">
                                    {wbResults.impuritiesQuantity.toFixed(2)}
                                </div>
                                <div className="text-sm text-red-500 flex items-center gap-1"><Package className="w-3 h-3" /> طن ({wbResults.impuritiesPercentage.toFixed(1)}%)</div>
                            </div>
                        </div>

                        {/* Detailed Results Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gold-100">
                                        <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800 rounded-tr-xl">
                                            المكون
                                        </th>
                                        <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">
                                            الكمية (طن)
                                        </th>
                                        <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800 rounded-tl-xl">
                                            النسبة (%)
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-gold-100 hover:bg-gold-50/50 transition-colors">
                                        <td className="px-4 py-3 text-wheat-900 font-medium">كسر الحنطة</td>
                                        <td className="px-4 py-3 text-wheat-800">{wbResults.wheatBreakQuantity.toFixed(2)}</td>
                                        <td className="px-4 py-3 text-wheat-800">{wbResults.wheatBreakPercentage.toFixed(2)}%</td>
                                    </tr>
                                    <tr className="hover:bg-gold-50/50 transition-colors">
                                        <td className="px-4 py-3 text-wheat-900 font-medium">الشوائب</td>
                                        <td className="px-4 py-3 text-wheat-800">{wbResults.impuritiesQuantity.toFixed(2)}</td>
                                        <td className="px-4 py-3 text-wheat-800">{wbResults.impuritiesPercentage.toFixed(2)}%</td>
                                    </tr>
                                    <tr className="bg-gold-200 font-bold">
                                        <td className="px-4 py-3 text-wheat-900 rounded-br-xl">المجموع</td>
                                        <td className="px-4 py-3 text-wheat-900">{wbResults.totalQuantity.toFixed(2)} طن</td>
                                        <td className="px-4 py-3 text-wheat-900 rounded-bl-xl">100%</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </motion.section>
                )}
            </main>
        </div>
    );
}
