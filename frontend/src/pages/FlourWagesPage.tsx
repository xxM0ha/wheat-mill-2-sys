import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Plus, Trash2, Users, DollarSign, Banknote, X, Printer, Edit2, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFeasibility } from '../context/FeasibilityContext';
import { openPrintWindow } from '../utils/printUtils';

export default function FlourWagesPage() {
    const navigate = useNavigate();
    const { wages, addWage, removeWage, updateWage, updateWageAdvance, totalWages, totalAdvances, loading } = useFeasibility();

    const [newName, setNewName] = useState('');
    const [newPosition, setNewPosition] = useState('');
    const [newAmount, setNewAmount] = useState('');
    const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);
    const [saving, setSaving] = useState(false);

    // Edit State
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editName, setEditName] = useState('');
    const [editPosition, setEditPosition] = useState('');
    const [editAmount, setEditAmount] = useState('');
    const [editDate, setEditDate] = useState('');

    // Advance popup state
    const [showAdvancePopup, setShowAdvancePopup] = useState(false);
    const [selectedWageId, setSelectedWageId] = useState<number | null>(null);
    const [advanceAmount, setAdvanceAmount] = useState('');
    const [savingAdvance, setSavingAdvance] = useState(false);

    const handleAdd = async () => {
        const amount = parseFloat(newAmount);
        if (!newName.trim() || !newPosition.trim() || isNaN(amount) || amount <= 0 || !newDate) return;

        try {
            setSaving(true);
            await addWage(newName.trim(), newPosition.trim(), amount, newDate);
            setNewName('');
            setNewPosition('');
            setNewAmount('');
            setNewDate(new Date().toISOString().split('T')[0]);
        } catch (error) {
            console.error('Failed to add salary:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleRemove = async (id: number) => {
        try {
            await removeWage(id);
        } catch (error) {
            console.error('Failed to remove salary:', error);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleAdd();
    };

    const handleStartEdit = (wage: any) => {
        setEditingId(wage.id);
        setEditName(wage.employeeName);
        setEditPosition(wage.position);
        setEditAmount(wage.amount.toString());
        setEditDate(wage.date);
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setEditName('');
        setEditPosition('');
        setEditAmount('');
        setEditDate('');
    };

    const handleSaveEdit = async (id: number) => {
        const amount = parseFloat(editAmount);
        if (!editName.trim() || !editPosition.trim() || isNaN(amount) || amount <= 0 || !editDate) return;

        try {
            await updateWage(id, {
                employeeName: editName.trim(),
                position: editPosition.trim(),
                amount: amount,
                date: editDate
            });
            setEditingId(null);
        } catch (error) {
            console.error('Failed to update wage:', error);
        }
    };

    const handleAddAdvance = async () => {
        if (selectedWageId === null) return;
        const amount = parseFloat(advanceAmount);
        if (isNaN(amount) || amount <= 0) return;

        const wage = wages.find(w => w.id === selectedWageId);
        if (!wage) return;

        try {
            setSavingAdvance(true);
            const newAdvance = wage.advance + amount;
            await updateWageAdvance(selectedWageId, newAdvance);
            setShowAdvancePopup(false);
            setSelectedWageId(null);
            setAdvanceAmount('');
        } catch (error) {
            console.error('Failed to add advance:', error);
        } finally {
            setSavingAdvance(false);
        }
    };

    const openAdvancePopup = () => {
        setSelectedWageId(wages.length > 0 ? wages[0].id : null);
        setAdvanceAmount('');
        setShowAdvancePopup(true);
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
                            الرواتب - طحين الصفر
                        </h1>
                        <button
                            onClick={() => openPrintWindow({
                                title: 'كشف الرواتب',
                                subtitle: 'طحين الصفر - كشف الرواتب والسلف',
                                accentColor: 'green',
                                columns: [
                                    { header: '#', key: 'index', align: 'center' },
                                    { header: 'اسم الموظف', key: 'name' },
                                    { header: 'المنصب', key: 'position' },
                                    { header: 'المبلغ (IQD)', key: 'amount', align: 'center' },
                                    { header: 'السلف (IQD)', key: 'advance', align: 'center' },
                                    { header: 'الصافي (IQD)', key: 'net', align: 'center' },
                                    { header: 'التاريخ', key: 'date', align: 'center' },
                                ],
                                data: wages.map((w, i) => ({
                                    index: i + 1,
                                    name: w.employeeName,
                                    position: w.position,
                                    amount: w.amount.toLocaleString('en-US'),
                                    advance: w.advance > 0 ? w.advance.toLocaleString('en-US') : '—',
                                    net: (w.amount - w.advance).toLocaleString('en-US'),
                                    date: w.date,
                                })),
                                summaryCards: [
                                    { label: 'عدد الموظفين', value: wages.length.toString() },
                                    { label: 'إجمالي الرواتب', value: totalWages.toLocaleString('en-US') + ' IQD', color: 'highlight' },
                                    { label: 'إجمالي السلف', value: totalAdvances.toLocaleString('en-US') + ' IQD' },
                                    { label: 'الصافي', value: (totalWages - totalAdvances).toLocaleString('en-US') + ' IQD' },
                                ],
                                footerTotals: [
                                    { label: 'المجموع', value: '' },
                                    { label: '', value: '' },
                                    { label: '', value: '' },
                                    { label: '', value: totalWages.toLocaleString('en-US') },
                                    { label: '', value: totalAdvances.toLocaleString('en-US') },
                                    { label: '', value: (totalWages - totalAdvances).toLocaleString('en-US') },
                                    { label: '', value: '' },
                                ],
                            })}
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-md text-sm"
                        >
                            <Printer className="w-4 h-4" />
                            <span>طباعة</span>
                        </button>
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
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-gradient-to-br from-green-500 to-green-700 rounded-xl">
                                <Users className="w-6 h-6 text-white" />
                            </div>
                            <h2 className="text-xl font-bold text-wheat-900">إدارة الرواتب</h2>
                        </div>
                        {wages.length > 0 && (
                            <button
                                onClick={openAdvancePopup}
                                className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:from-amber-600 hover:to-orange-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2 text-sm font-medium"
                            >
                                <Banknote className="w-4 h-4" />
                                <span>إضافة سلف</span>
                            </button>
                        )}
                    </div>

                    {/* Entry Form */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-wheat-700 mb-2">اسم الموظف</label>
                            <input
                                type="text"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="أدخل الاسم"
                                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-wheat-700 mb-2">المنصب</label>
                            <input
                                type="text"
                                value={newPosition}
                                onChange={(e) => setNewPosition(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="أدخل المنصب"
                                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-wheat-700 mb-2">المبلغ (IQD)</label>
                            <input
                                type="number"
                                value={newAmount}
                                onChange={(e) => setNewAmount(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="0"
                                min="0"
                                step="1"
                                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-wheat-700 mb-2">التاريخ</label>
                            <input
                                type="date"
                                value={newDate}
                                onChange={(e) => setNewDate(e.target.value)}
                                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={handleAdd}
                                disabled={saving}
                                className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                <Plus className="w-5 h-5" />
                                <span>{saving ? 'جاري الحفظ...' : 'إضافة'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Total Summary */}
                    {wages.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                            <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-4 text-white">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <DollarSign className="w-5 h-5" />
                                        <span className="font-medium">إجمالي الرواتب</span>
                                    </div>
                                    <span className="text-xl font-bold">{totalWages.toLocaleString('en-US')} IQD</span>
                                </div>
                            </div>
                            <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl p-4 text-white">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Banknote className="w-5 h-5" />
                                        <span className="font-medium">إجمالي السلف</span>
                                    </div>
                                    <span className="text-xl font-bold">{totalAdvances.toLocaleString('en-US')} IQD</span>
                                </div>
                            </div>
                            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-4 text-white">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <DollarSign className="w-5 h-5" />
                                        <span className="font-medium">الصافي</span>
                                    </div>
                                    <span className="text-xl font-bold">{(totalWages - totalAdvances).toLocaleString('en-US')} IQD</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gradient-to-r from-green-100 to-green-50">
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800 rounded-tr-xl">#</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">اسم الموظف</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">المنصب</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">المبلغ (IQD)</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">السلف (IQD)</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">الصافي (IQD)</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">التاريخ</th>
                                    <th className="px-4 py-3 text-center text-sm font-semibold text-wheat-800 rounded-tl-xl">إجراءات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {wages.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="px-4 py-8 text-center text-wheat-500">
                                            لا توجد رواتب مضافة. قم بإضافة راتب جديد.
                                        </td>
                                    </tr>
                                ) : (
                                    wages.map((wage, index) => (
                                        <motion.tr
                                            key={wage.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="border-b border-wheat-100 hover:bg-green-50/50 transition-colors"
                                        >
                                            <td className="px-4 py-3 text-wheat-700">{index + 1}</td>
                                            <td className="px-4 py-3 text-wheat-900 font-medium">
                                                {editingId === wage.id ? (
                                                    <input
                                                        type="text"
                                                        value={editName}
                                                        onChange={(e) => setEditName(e.target.value)}
                                                        className="w-full p-1 border border-wheat-300 rounded focus:border-wheat-500 focus:ring-1 focus:ring-wheat-500"
                                                    />
                                                ) : (
                                                    wage.employeeName
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-wheat-800">
                                                {editingId === wage.id ? (
                                                    <input
                                                        type="text"
                                                        value={editPosition}
                                                        onChange={(e) => setEditPosition(e.target.value)}
                                                        className="w-full p-1 border border-wheat-300 rounded focus:border-wheat-500 focus:ring-1 focus:ring-wheat-500"
                                                    />
                                                ) : (
                                                    wage.position
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-wheat-900">
                                                {editingId === wage.id ? (
                                                    <input
                                                        type="number"
                                                        value={editAmount}
                                                        onChange={(e) => setEditAmount(e.target.value)}
                                                        className="w-full p-1 border border-wheat-300 rounded focus:border-wheat-500 focus:ring-1 focus:ring-wheat-500"
                                                    />
                                                ) : (
                                                    wage.amount.toLocaleString('en-US') + ' IQD'
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                {wage.advance > 0 ? (
                                                    <span className="text-amber-600 font-medium">{wage.advance.toLocaleString('en-US')} IQD</span>
                                                ) : (
                                                    <span className="text-wheat-400">—</span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className={`font-semibold ${(wage.amount - wage.advance) < 0 ? 'text-red-600' : 'text-green-700'}`}>
                                                    {(wage.amount - wage.advance).toLocaleString('en-US')} IQD
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-wheat-700">
                                                {editingId === wage.id ? (
                                                    <input
                                                        type="date"
                                                        value={editDate}
                                                        onChange={(e) => setEditDate(e.target.value)}
                                                        className="w-full p-1 border border-wheat-300 rounded focus:border-wheat-500 focus:ring-1 focus:ring-wheat-500"
                                                    />
                                                ) : (
                                                    wage.date
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    {editingId === wage.id ? (
                                                        <>
                                                            <button
                                                                onClick={() => handleSaveEdit(wage.id)}
                                                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                                title="حفظ"
                                                            >
                                                                <Check className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={handleCancelEdit}
                                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                                title="إلغاء check"
                                                            >
                                                                <X className="w-4 h-4" />
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button
                                                                onClick={() => handleStartEdit(wage)}
                                                                className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                                                                title="تعديل"
                                                            >
                                                                <Edit2 className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => handleRemove(wage.id)}
                                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                                title="حذف"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.section>
            </main>

            {/* Advance Popup Modal */}
            <AnimatePresence>
                {showAdvancePopup && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                        onClick={() => setShowAdvancePopup(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl">
                                        <Banknote className="w-5 h-5 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold text-wheat-900">إضافة سلف</h3>
                                </div>
                                <button
                                    onClick={() => setShowAdvancePopup(false)}
                                    className="p-2 hover:bg-wheat-100 rounded-lg transition-colors"
                                >
                                    <X className="w-5 h-5 text-wheat-500" />
                                </button>
                            </div>

                            {/* Select Employee */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-wheat-700 mb-2">اختر الموظف</label>
                                <select
                                    value={selectedWageId ?? ''}
                                    onChange={(e) => setSelectedWageId(Number(e.target.value))}
                                    className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all bg-white"
                                >
                                    {wages.map((wage) => (
                                        <option key={wage.id} value={wage.id}>
                                            {wage.employeeName} — {wage.position} (الراتب: {wage.amount.toLocaleString('en-US')} IQD)
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Current advance info */}
                            {selectedWageId && (() => {
                                const selectedWage = wages.find(w => w.id === selectedWageId);
                                if (!selectedWage) return null;
                                return (
                                    <div className="mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-amber-700">السلف الحالي:</span>
                                            <span className="font-semibold text-amber-800">{selectedWage.advance.toLocaleString('en-US')} IQD</span>
                                        </div>
                                    </div>
                                );
                            })()}

                            {/* Advance Amount */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-wheat-700 mb-2">مبلغ السلف (IQD)</label>
                                <input
                                    type="number"
                                    value={advanceAmount}
                                    onChange={(e) => setAdvanceAmount(e.target.value)}
                                    onKeyPress={(e) => { if (e.key === 'Enter') handleAddAdvance(); }}
                                    placeholder="أدخل مبلغ السلف"
                                    min="0"
                                    step="1"
                                    className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all text-lg"
                                    autoFocus
                                />
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3">
                                <button
                                    onClick={handleAddAdvance}
                                    disabled={savingAdvance || !advanceAmount || !selectedWageId}
                                    className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:from-amber-600 hover:to-orange-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 font-medium"
                                >
                                    <Banknote className="w-5 h-5" />
                                    <span>{savingAdvance ? 'جاري الحفظ...' : 'إضافة السلف'}</span>
                                </button>
                                <button
                                    onClick={() => setShowAdvancePopup(false)}
                                    className="px-6 py-3 border border-wheat-300 text-wheat-700 rounded-xl hover:bg-wheat-50 transition-all font-medium"
                                >
                                    إلغاء
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
