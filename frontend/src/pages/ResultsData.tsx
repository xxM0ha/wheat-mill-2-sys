import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Droplets, FlaskConical, Sprout, Save, Package, Printer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFeasibility } from '../context/FeasibilityContext';
import { openPrintWindow } from '../utils/printUtils';

export default function ResultsData() {
  const navigate = useNavigate();
  const {
    resultData,
    setResultData,
    saveResultData,
    hydroponicResults,
    priceData,
    loading,
  } = useFeasibility();

  const [saving, setSaving] = useState(false);

  const impuritiesPercentage = useMemo(() => {
    const remaining = 100 - resultData.flourPercentage - resultData.branPercentage;
    return Math.max(0, remaining);
  }, [resultData.flourPercentage, resultData.branPercentage]);

  // Use editable bags per ton from price data
  const bagsPerTon = priceData.bagsPerTon || 20;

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
              onClick={() => navigate('/zero-flour-feasibility')}
              className="flex items-center gap-2 text-wheat-700 hover:text-wheat-900 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              <span>العودة</span>
            </button>
            <h1 className="text-xl sm:text-2xl font-bold text-wheat-900">
              بيانات النتائج
            </h1>
            <button
              onClick={() => {
                const bagsPerTonVal = priceData.bagsPerTon || 20;
                const printData = hydroponicResults ? [
                  { component: 'الطحين', bags: (hydroponicResults.flourQuantity * bagsPerTonVal).toFixed(0), percentage: hydroponicResults.flourPercentage.toFixed(2) + '%' },
                  { component: 'النخالة', bags: (hydroponicResults.branQuantity * bagsPerTonVal).toFixed(0), percentage: hydroponicResults.branPercentage.toFixed(2) + '%' },
                  { component: 'الشوائب', bags: (hydroponicResults.impuritiesQuantity * bagsPerTonVal).toFixed(0), percentage: hydroponicResults.impuritiesPercentage.toFixed(2) + '%' },
                ] : [];
                openPrintWindow({
                  title: 'بيانات النتائج',
                  subtitle: 'نتائج النمو المائي والنسب',
                  accentColor: 'green',
                  columns: [
                    { header: 'المكون', key: 'component' },
                    { header: 'عدد الأكياس', key: 'bags', align: 'center' },
                    { header: 'النسبة (%)', key: 'percentage', align: 'center' },
                  ],
                  data: printData,
                  summaryCards: [
                    { label: 'نسبة الرطوبة', value: resultData.moisture.toFixed(2) + '%' },
                    { label: 'نسبة الطحين', value: resultData.flourPercentage.toFixed(2) + '%' },
                    { label: 'نسبة النخالة', value: resultData.branPercentage.toFixed(2) + '%' },
                    { label: 'نسبة الشوائب', value: impuritiesPercentage.toFixed(2) + '%' },
                  ],
                  footerTotals: hydroponicResults ? [
                    { label: 'المجموع', value: '' },
                    { label: '', value: (hydroponicResults.adjustedTotal * bagsPerTonVal).toFixed(0) + ' كيس' },
                    { label: '', value: '100%' },
                  ] : undefined,
                });
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-md text-sm"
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

          {/* Result Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-wheat-700 mb-2">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4" />
                  <span>نسبة النمو المائي (%)</span>
                </div>
              </label>
              <input
                type="number"
                value={resultData.moisture || ''}
                onChange={(e) => setResultData({ ...resultData, moisture: parseFloat(e.target.value) || 0 })}
                placeholder="0"
                min="0"
                max="100"
                step="0.1"
                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-wheat-700 mb-2">
                نسبة الطحين (%)
              </label>
              <input
                type="number"
                value={resultData.flourPercentage || ''}
                onChange={(e) => setResultData({ ...resultData, flourPercentage: parseFloat(e.target.value) || 0 })}
                placeholder="0"
                min="0"
                max="100"
                step="0.1"
                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-wheat-700 mb-2">
                نسبة النخالة (%)
              </label>
              <input
                type="number"
                value={resultData.branPercentage || ''}
                onChange={(e) => setResultData({ ...resultData, branPercentage: parseFloat(e.target.value) || 0 })}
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

        {/* Hydroponic Growth Results */}
        {hydroponicResults && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg p-6 border border-green-200"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-green-900">نتائج النمو المائي</h2>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-xl p-4 shadow-md border border-green-100">
                <div className="text-sm text-wheat-600 mb-1">الكمية بعد التعديل</div>
                <div className="text-2xl font-bold text-wheat-900">
                  {(hydroponicResults.adjustedTotal * bagsPerTon).toFixed(0)}
                </div>
                <div className="text-sm text-wheat-500 flex items-center gap-1"><Package className="w-3 h-3" /> كيس</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-md border border-gold-100">
                <div className="text-sm text-gold-600 mb-1">كمية الطحين</div>
                <div className="text-2xl font-bold text-gold-700">
                  {(hydroponicResults.flourQuantity * bagsPerTon).toFixed(0)}
                </div>
                <div className="text-sm text-gold-500 flex items-center gap-1"><Package className="w-3 h-3" /> كيس ({hydroponicResults.flourPercentage.toFixed(1)}%)</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-md border border-amber-100">
                <div className="text-sm text-amber-600 mb-1">كمية النخالة</div>
                <div className="text-2xl font-bold text-amber-700">
                  {(hydroponicResults.branQuantity * bagsPerTon).toFixed(0)}
                </div>
                <div className="text-sm text-amber-500 flex items-center gap-1"><Package className="w-3 h-3" /> كيس ({hydroponicResults.branPercentage.toFixed(1)}%)</div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-md border border-red-100">
                <div className="text-sm text-red-600 mb-1">كمية الشوائب</div>
                <div className="text-2xl font-bold text-red-700">
                  {(hydroponicResults.impuritiesQuantity * bagsPerTon).toFixed(0)}
                </div>
                <div className="text-sm text-red-500 flex items-center gap-1"><Package className="w-3 h-3" /> كيس ({hydroponicResults.impuritiesPercentage.toFixed(1)}%)</div>
              </div>
            </div>

            {/* Detailed Results Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-green-100">
                    <th className="px-4 py-3 text-right text-sm font-semibold text-green-800 rounded-tr-xl">
                      المكون
                    </th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-green-800">
                      عدد الأكياس
                    </th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-green-800 rounded-tl-xl">
                      النسبة (%)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-green-100 hover:bg-green-50/50 transition-colors">
                    <td className="px-4 py-3 text-green-900 font-medium">الطحين</td>
                    <td className="px-4 py-3 text-green-800">{(hydroponicResults.flourQuantity * bagsPerTon).toFixed(0)}</td>
                    <td className="px-4 py-3 text-green-800">{hydroponicResults.flourPercentage.toFixed(2)}%</td>
                  </tr>
                  <tr className="border-b border-green-100 hover:bg-green-50/50 transition-colors">
                    <td className="px-4 py-3 text-green-900 font-medium">النخالة</td>
                    <td className="px-4 py-3 text-green-800">{(hydroponicResults.branQuantity * bagsPerTon).toFixed(0)}</td>
                    <td className="px-4 py-3 text-green-800">{hydroponicResults.branPercentage.toFixed(2)}%</td>
                  </tr>
                  <tr className="hover:bg-green-50/50 transition-colors">
                    <td className="px-4 py-3 text-green-900 font-medium">الشوائب</td>
                    <td className="px-4 py-3 text-green-800">{(hydroponicResults.impuritiesQuantity * bagsPerTon).toFixed(0)}</td>
                    <td className="px-4 py-3 text-green-800">{hydroponicResults.impuritiesPercentage.toFixed(2)}%</td>
                  </tr>
                  <tr className="bg-green-200 font-bold">
                    <td className="px-4 py-3 text-green-900 rounded-br-xl">المجموع</td>
                    <td className="px-4 py-3 text-green-900">{(hydroponicResults.adjustedTotal * bagsPerTon).toFixed(0)} كيس</td>
                    <td className="px-4 py-3 text-green-900 rounded-bl-xl">100%</td>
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
