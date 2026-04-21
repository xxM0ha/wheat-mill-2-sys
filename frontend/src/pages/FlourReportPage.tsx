import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    ArrowRight, FileBarChart, TrendingUp, TrendingDown,
    DollarSign, Users, Receipt, Package, Wheat, BarChart3,
    CheckCircle2, XCircle, MinusCircle, Printer,
} from 'lucide-react';
import { useFeasibility } from '../context/FeasibilityContext';
import { openPrintWindow } from '../utils/printUtils';

export default function FlourReportPage() {
    const navigate = useNavigate();
    const {
        hydroponicResults,
        priceData,
        wages,
        totalWages,
        expenses,
        totalExpenses,
        totalQuantity,
        loading,
    } = useFeasibility();

    const bagsPerTon = priceData.bagsPerTon || 20;

    // Revenue calculations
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

    const flourRevenue = useMemo(() => flourBags * priceData.flourPrice, [flourBags, priceData.flourPrice]);
    const branRevenue = useMemo(() => branBags * priceData.branPrice, [branBags, priceData.branPrice]);
    const impuritiesRevenue = useMemo(() => impuritiesBags * priceData.impuritiesPrice, [impuritiesBags, priceData.impuritiesPrice]);
    const totalRevenue = useMemo(() => flourRevenue + branRevenue + impuritiesRevenue, [flourRevenue, branRevenue, impuritiesRevenue]);

    // Profit = Revenue - Expenses - Wages
    const profit = useMemo(() => totalRevenue - totalExpenses - totalWages, [totalRevenue, totalExpenses, totalWages]);
    const profitPercentage = useMemo(() => totalRevenue > 0 ? (profit / totalRevenue) * 100 : 0, [profit, totalRevenue]);
    const isProfit = profit > 0;
    const isLoss = profit < 0;

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-wheat-50 via-white to-gold-50 flex items-center justify-center">
                <div className="text-wheat-600 text-lg">جاري التحميل...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-wheat-50 via-white to-gold-50" dir="rtl">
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
                            التقرير المالي - طحين الصفر
                        </h1>
                        <button
                            onClick={() => {
                                if (!hydroponicResults) return;
                                openPrintWindow({
                                    title: 'التقرير المالي - طحين الصفر',
                                    subtitle: `صافي ${isProfit ? 'الربح' : isLoss ? 'الخسارة' : 'الحساب'}: ${Math.abs(profit).toLocaleString('en-US')} IQD (${Math.abs(profitPercentage).toFixed(1)}%)`,
                                    accentColor: isProfit ? 'green' : isLoss ? 'red' : 'wheat',
                                    columns: [
                                        { header: 'المكون', key: 'component' },
                                        { header: 'عدد الأكياس', key: 'bags', align: 'center' },
                                        { header: 'سعر الكيس (IQD)', key: 'price', align: 'center' },
                                        { header: 'الإجمالي (IQD)', key: 'total', align: 'center' },
                                    ],
                                    data: [
                                        { component: 'الطحين', bags: Math.round(flourBags).toLocaleString('en-US'), price: priceData.flourPrice.toLocaleString('en-US'), total: flourRevenue.toLocaleString('en-US') },
                                        { component: 'النخالة', bags: Math.round(branBags).toLocaleString('en-US'), price: priceData.branPrice.toLocaleString('en-US'), total: branRevenue.toLocaleString('en-US') },
                                        { component: 'الشوائب', bags: Math.round(impuritiesBags).toLocaleString('en-US'), price: priceData.impuritiesPrice.toLocaleString('en-US'), total: impuritiesRevenue.toLocaleString('en-US') },
                                    ],
                                    summaryCards: [
                                        { label: 'إجمالي الإيرادات', value: totalRevenue.toLocaleString('en-US') + ' IQD' },
                                        { label: 'إجمالي المصاريف', value: totalExpenses.toLocaleString('en-US') + ' IQD' },
                                        { label: 'إجمالي الرواتب', value: totalWages.toLocaleString('en-US') + ' IQD' },
                                        { label: isProfit ? 'صافي الربح' : isLoss ? 'صافي الخسارة' : 'تعادل', value: Math.abs(profit).toLocaleString('en-US') + ' IQD', color: 'highlight' },
                                    ],
                                    footerTotals: [
                                        { label: 'إجمالي الإيرادات', value: '' },
                                        { label: '', value: '' },
                                        { label: '', value: '' },
                                        { label: '', value: totalRevenue.toLocaleString('en-US') + ' IQD' },
                                    ],
                                    extraSections: [
                                        {
                                            title: 'ملخص الحساب النهائي',
                                            html: `<table style="width:100%;border-collapse:collapse;font-size:10pt;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
                                                <tbody>
                                                    <tr style="background:#eff6ff;border-bottom:1px solid #e5e7eb;"><td style="padding:10px 16px;font-weight:600;">إجمالي الإيرادات</td><td style="padding:10px 16px;text-align:left;font-weight:700;color:#2563eb;">${totalRevenue.toLocaleString('en-US')} IQD</td></tr>
                                                    <tr style="background:#fff7ed;border-bottom:1px solid #e5e7eb;"><td style="padding:10px 16px;font-weight:600;">(-) إجمالي المصاريف</td><td style="padding:10px 16px;text-align:left;font-weight:700;color:#ea580c;">${totalExpenses.toLocaleString('en-US')} IQD</td></tr>
                                                    <tr style="background:#f0fdf4;border-bottom:1px solid #e5e7eb;"><td style="padding:10px 16px;font-weight:600;">(-) إجمالي الرواتب</td><td style="padding:10px 16px;text-align:left;font-weight:700;color:#16a34a;">${totalWages.toLocaleString('en-US')} IQD</td></tr>
                                                    <tr style="background:${isProfit ? '#dcfce7' : isLoss ? '#fef2f2' : '#f3f4f6'};border-top:3px solid ${isProfit ? '#16a34a' : isLoss ? '#dc2626' : '#6b7280'};"><td style="padding:12px 16px;font-weight:800;font-size:11pt;">${isProfit ? 'صافي الربح' : isLoss ? 'صافي الخسارة' : 'تعادل'}</td><td style="padding:12px 16px;text-align:left;font-weight:900;font-size:14pt;color:${isProfit ? '#166534' : isLoss ? '#991b1b' : '#374151'};">${Math.abs(profit).toLocaleString('en-US')} IQD</td></tr>
                                                </tbody>
                                            </table>`,
                                        },
                                    ],
                                });
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-wheat-600 to-gold-600 text-white rounded-xl hover:from-wheat-700 hover:to-gold-700 transition-all shadow-md text-sm"
                        >
                            <Printer className="w-4 h-4" />
                            <span>طباعة</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 space-y-6">
                {/* No data message */}
                {!hydroponicResults && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center"
                    >
                        <p className="text-yellow-800 text-lg">
                            لا توجد بيانات كافية لإنشاء التقرير. يرجى إدخال شحنات الحنطة والنتائج والأسعار أولاً.
                        </p>
                    </motion.div>
                )}

                {hydroponicResults && (
                    <>
                        {/* Profit/Loss Hero Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className={`relative overflow-hidden rounded-2xl p-6 sm:p-8 shadow-xl ${isProfit
                                ? 'bg-gradient-to-br from-green-500 to-emerald-700'
                                : isLoss
                                    ? 'bg-gradient-to-br from-red-500 to-red-700'
                                    : 'bg-gradient-to-br from-gray-500 to-gray-700'
                                }`}
                        >
                            <div className="absolute top-0 left-0 w-full h-full opacity-10">
                                <div className="absolute top-4 left-4 w-32 h-32 rounded-full bg-white/20 blur-xl" />
                                <div className="absolute bottom-4 right-4 w-40 h-40 rounded-full bg-white/15 blur-2xl" />
                            </div>

                            <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-sm">
                                        {isProfit ? (
                                            <CheckCircle2 className="w-10 h-10 text-white" />
                                        ) : isLoss ? (
                                            <XCircle className="w-10 h-10 text-white" />
                                        ) : (
                                            <MinusCircle className="w-10 h-10 text-white" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-white/80 text-sm mb-1">
                                            {isProfit ? 'صافي الربح' : isLoss ? 'صافي الخسارة' : 'لا ربح ولا خسارة'}
                                        </p>
                                        <p className="text-4xl sm:text-5xl font-black text-white">
                                            {Math.abs(profit).toLocaleString('en-US')}
                                        </p>
                                        <p className="text-white/70 text-sm mt-1">دينار عراقي (IQD)</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <div className={`flex items-center gap-1 px-4 py-2 rounded-xl ${isProfit ? 'bg-green-400/30' : isLoss ? 'bg-red-400/30' : 'bg-gray-400/30'
                                        }`}>
                                        {isProfit ? (
                                            <TrendingUp className="w-5 h-5 text-white" />
                                        ) : isLoss ? (
                                            <TrendingDown className="w-5 h-5 text-white" />
                                        ) : (
                                            <MinusCircle className="w-5 h-5 text-white" />
                                        )}
                                        <span className="text-xl font-bold text-white">
                                            {Math.abs(profitPercentage).toFixed(1)}%
                                        </span>
                                    </div>
                                    <span className="text-white/60 text-xs">نسبة من الإيرادات</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Summary Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {/* Revenue */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-blue-500"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="p-2 rounded-lg bg-blue-50">
                                        <DollarSign className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <span className="text-sm font-medium text-wheat-600">إجمالي الإيرادات</span>
                                </div>
                                <p className="text-2xl sm:text-3xl font-black text-wheat-900">
                                    {totalRevenue.toLocaleString('en-US')}
                                </p>
                                <p className="text-xs text-wheat-500 mt-1">IQD</p>
                            </motion.div>

                            {/* Expenses */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.15 }}
                                className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-orange-500"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="p-2 rounded-lg bg-orange-50">
                                        <Receipt className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <span className="text-sm font-medium text-wheat-600">إجمالي المصاريف</span>
                                </div>
                                <p className="text-2xl sm:text-3xl font-black text-wheat-900">
                                    {totalExpenses.toLocaleString('en-US')}
                                </p>
                                <p className="text-xs text-wheat-500 mt-1">IQD ({expenses.length} مصروف)</p>
                            </motion.div>

                            {/* Wages */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-green-500"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="p-2 rounded-lg bg-green-50">
                                        <Users className="w-5 h-5 text-green-600" />
                                    </div>
                                    <span className="text-sm font-medium text-wheat-600">إجمالي الرواتب</span>
                                </div>
                                <p className="text-2xl sm:text-3xl font-black text-wheat-900">
                                    {totalWages.toLocaleString('en-US')}
                                </p>
                                <p className="text-xs text-wheat-500 mt-1">IQD ({wages.length} موظف)</p>
                            </motion.div>
                        </div>

                        {/* Revenue Breakdown */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="bg-white rounded-2xl shadow-lg p-6"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl">
                                    <BarChart3 className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-xl font-bold text-wheat-900">تفاصيل الإيرادات</h2>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gradient-to-r from-blue-50 to-wheat-50">
                                            <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800 rounded-tr-xl">المكون</th>
                                            <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">عدد الأكياس</th>
                                            <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">سعر الكيس (IQD)</th>
                                            <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800 rounded-tl-xl">الإجمالي (IQD)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b border-wheat-100 hover:bg-wheat-50/50 transition-colors">
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <Package className="w-4 h-4 text-gold-600" />
                                                    <span className="font-medium text-wheat-900">الطحين</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-wheat-800">{Math.round(flourBags).toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 text-wheat-800">{priceData.flourPrice.toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 font-bold text-gold-700">{flourRevenue.toLocaleString('en-US')}</td>
                                        </tr>
                                        <tr className="border-b border-wheat-100 hover:bg-wheat-50/50 transition-colors">
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <Wheat className="w-4 h-4 text-amber-600" />
                                                    <span className="font-medium text-wheat-900">النخالة</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-wheat-800">{Math.round(branBags).toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 text-wheat-800">{priceData.branPrice.toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 font-bold text-amber-700">{branRevenue.toLocaleString('en-US')}</td>
                                        </tr>
                                        <tr className="border-b border-wheat-100 hover:bg-wheat-50/50 transition-colors">
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <Package className="w-4 h-4 text-red-500" />
                                                    <span className="font-medium text-wheat-900">الشوائب</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-wheat-800">{Math.round(impuritiesBags).toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 text-wheat-800">{priceData.impuritiesPrice.toLocaleString('en-US')}</td>
                                            <td className="px-4 py-3 font-bold text-red-600">{impuritiesRevenue.toLocaleString('en-US')}</td>
                                        </tr>
                                        <tr className="bg-blue-600 text-white font-bold">
                                            <td className="px-4 py-3 rounded-br-xl" colSpan={3}>إجمالي الإيرادات</td>
                                            <td className="px-4 py-3 rounded-bl-xl text-lg">{totalRevenue.toLocaleString('en-US')} IQD</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </motion.section>

                        {/* Deductions Table */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white rounded-2xl shadow-lg p-6"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl">
                                    <Receipt className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-xl font-bold text-wheat-900">الاستقطاعات (المصاريف + الرواتب)</h2>
                            </div>

                            <div className="space-y-4">
                                {/* Expenses */}
                                {expenses.length > 0 && (
                                    <div>
                                        <h3 className="text-sm font-bold text-orange-700 mb-2 flex items-center gap-2">
                                            <Receipt className="w-4 h-4" />
                                            المصاريف
                                        </h3>
                                        <div className="overflow-x-auto">
                                            <table className="w-full">
                                                <thead>
                                                    <tr className="bg-orange-50">
                                                        <th className="px-4 py-2 text-right text-xs font-semibold text-orange-800 rounded-tr-lg">#</th>
                                                        <th className="px-4 py-2 text-right text-xs font-semibold text-orange-800">الوصف</th>
                                                        <th className="px-4 py-2 text-right text-xs font-semibold text-orange-800 rounded-tl-lg">المبلغ (IQD)</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {expenses.map((exp, i) => (
                                                        <tr key={exp.id} className="border-b border-orange-100 hover:bg-orange-50/50">
                                                            <td className="px-4 py-2 text-xs text-wheat-400">{i + 1}</td>
                                                            <td className="px-4 py-2 text-sm text-wheat-800">{exp.description}</td>
                                                            <td className="px-4 py-2 text-sm font-semibold text-orange-700">{exp.amount.toLocaleString('en-US')}</td>
                                                        </tr>
                                                    ))}
                                                    <tr className="bg-orange-100 font-bold">
                                                        <td className="px-4 py-2" colSpan={2}>المجموع</td>
                                                        <td className="px-4 py-2 text-orange-800">{totalExpenses.toLocaleString('en-US')}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}

                                {/* Wages */}
                                {wages.length > 0 && (
                                    <div>
                                        <h3 className="text-sm font-bold text-green-700 mb-2 flex items-center gap-2">
                                            <Users className="w-4 h-4" />
                                            الرواتب
                                        </h3>
                                        <div className="overflow-x-auto">
                                            <table className="w-full">
                                                <thead>
                                                    <tr className="bg-green-50">
                                                        <th className="px-4 py-2 text-right text-xs font-semibold text-green-800 rounded-tr-lg">#</th>
                                                        <th className="px-4 py-2 text-right text-xs font-semibold text-green-800">الموظف</th>
                                                        <th className="px-4 py-2 text-right text-xs font-semibold text-green-800">المنصب</th>
                                                        <th className="px-4 py-2 text-right text-xs font-semibold text-green-800">التاريخ</th>
                                                        <th className="px-4 py-2 text-right text-xs font-semibold text-green-800 rounded-tl-lg">المبلغ (IQD)</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {wages.map((wage, i) => (
                                                        <tr key={wage.id} className="border-b border-green-100 hover:bg-green-50/50">
                                                            <td className="px-4 py-2 text-xs text-wheat-400">{i + 1}</td>
                                                            <td className="px-4 py-2 text-sm text-wheat-800">{wage.employeeName}</td>
                                                            <td className="px-4 py-2 text-sm text-wheat-600">{wage.position}</td>
                                                            <td className="px-4 py-2 text-sm text-wheat-600">{wage.date}</td>
                                                            <td className="px-4 py-2 text-sm font-semibold text-green-700">{wage.amount.toLocaleString('en-US')}</td>
                                                        </tr>
                                                    ))}
                                                    <tr className="bg-green-100 font-bold">
                                                        <td className="px-4 py-2" colSpan={4}>المجموع</td>
                                                        <td className="px-4 py-2 text-green-800">{totalWages.toLocaleString('en-US')}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}

                                {expenses.length === 0 && wages.length === 0 && (
                                    <div className="text-center py-6 text-wheat-400">
                                        <p>لا توجد مصاريف أو رواتب مسجلة</p>
                                    </div>
                                )}
                            </div>
                        </motion.section>

                        {/* Final Profit Calculation Summary */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 }}
                            className="bg-white rounded-2xl shadow-lg p-6"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-gradient-to-br from-wheat-600 to-gold-700 rounded-xl">
                                    <FileBarChart className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-xl font-bold text-wheat-900">ملخص الحساب النهائي</h2>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center justify-between py-3 px-4 bg-blue-50 rounded-xl">
                                    <span className="font-medium text-wheat-800 flex items-center gap-2">
                                        <DollarSign className="w-4 h-4 text-blue-600" />
                                        إجمالي الإيرادات (أسعار الكميات)
                                    </span>
                                    <span className="font-bold text-blue-700 text-lg">
                                        {totalRevenue.toLocaleString('en-US')} IQD
                                    </span>
                                </div>

                                <div className="flex items-center justify-between py-3 px-4 bg-orange-50 rounded-xl">
                                    <span className="font-medium text-wheat-800 flex items-center gap-2">
                                        <Receipt className="w-4 h-4 text-orange-600" />
                                        (-) إجمالي المصاريف
                                    </span>
                                    <span className="font-bold text-orange-700 text-lg">
                                        {totalExpenses.toLocaleString('en-US')} IQD
                                    </span>
                                </div>

                                <div className="flex items-center justify-between py-3 px-4 bg-green-50 rounded-xl">
                                    <span className="font-medium text-wheat-800 flex items-center gap-2">
                                        <Users className="w-4 h-4 text-green-600" />
                                        (-) إجمالي الرواتب
                                    </span>
                                    <span className="font-bold text-green-700 text-lg">
                                        {totalWages.toLocaleString('en-US')} IQD
                                    </span>
                                </div>

                                <div className="border-t-2 border-wheat-200 pt-3">
                                    <div className={`flex items-center justify-between py-4 px-5 rounded-xl ${isProfit ? 'bg-green-100' : isLoss ? 'bg-red-100' : 'bg-gray-100'
                                        }`}>
                                        <span className={`font-bold text-lg flex items-center gap-2 ${isProfit ? 'text-green-800' : isLoss ? 'text-red-800' : 'text-gray-800'
                                            }`}>
                                            {isProfit ? (
                                                <TrendingUp className="w-5 h-5" />
                                            ) : isLoss ? (
                                                <TrendingDown className="w-5 h-5" />
                                            ) : (
                                                <MinusCircle className="w-5 h-5" />
                                            )}
                                            {isProfit ? 'صافي الربح' : isLoss ? 'صافي الخسارة' : 'تعادل'}
                                        </span>
                                        <span className={`font-black text-2xl ${isProfit ? 'text-green-700' : isLoss ? 'text-red-700' : 'text-gray-700'
                                            }`}>
                                            {Math.abs(profit).toLocaleString('en-US')} IQD
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Info */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="bg-wheat-50 border border-wheat-200 rounded-xl p-4"
                        >
                            <p className="text-wheat-700 text-sm">
                                <strong className="text-wheat-800">معادلة الربح:</strong> صافي الربح = إجمالي الإيرادات (أسعار الكميات) - إجمالي المصاريف - إجمالي الرواتب
                            </p>
                            <p className="text-wheat-600 text-xs mt-1">
                                إجمالي الكمية: {totalQuantity.toLocaleString('en-US')} طن | عدد الأكياس/طن: {bagsPerTon}
                            </p>
                        </motion.div>
                    </>
                )}
            </main>
        </div>
    );
}
