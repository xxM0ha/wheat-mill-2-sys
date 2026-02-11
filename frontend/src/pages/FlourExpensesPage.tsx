import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Plus, Trash2, Receipt, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFeasibility } from '../context/FeasibilityContext';

export default function FlourExpensesPage() {
    const navigate = useNavigate();
    const { expenses, addExpense, removeExpense, totalExpenses, loading } = useFeasibility();

    const [newDescription, setNewDescription] = useState('');
    const [newAmount, setNewAmount] = useState('');
    const [saving, setSaving] = useState(false);

    const handleAdd = async () => {
        const amount = parseFloat(newAmount);
        if (!newDescription.trim() || isNaN(amount) || amount <= 0) return;

        try {
            setSaving(true);
            await addExpense(newDescription.trim(), amount);
            setNewDescription('');
            setNewAmount('');
        } catch (error) {
            console.error('Failed to add expense:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleRemove = async (id: number) => {
        try {
            await removeExpense(id);
        } catch (error) {
            console.error('Failed to remove expense:', error);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleAdd();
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
                            المصاريف - طحين الصفر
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
                        <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl">
                            <Receipt className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="text-xl font-bold text-wheat-900">إدارة المصاريف</h2>
                    </div>

                    {/* Entry Form */}
                    <div className="flex flex-wrap gap-4 mb-6">
                        <div className="flex-1 min-w-[200px]">
                            <label className="block text-sm font-medium text-wheat-700 mb-2">الوصف</label>
                            <input
                                type="text"
                                value={newDescription}
                                onChange={(e) => setNewDescription(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="مثال: صيانة المعدات"
                                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-wheat-700 mb-2">المبلغ (IQD)</label>
                            <input
                                type="number"
                                value={newAmount}
                                onChange={(e) => setNewAmount(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="0"
                                min="0"
                                step="1"
                                className="w-full px-4 py-3 border border-wheat-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={handleAdd}
                                disabled={saving}
                                className="px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-xl hover:from-orange-700 hover:to-orange-800 transition-all shadow-md hover:shadow-lg flex items-center gap-2 disabled:opacity-50"
                            >
                                <Plus className="w-5 h-5" />
                                <span>{saving ? 'جاري الحفظ...' : 'إضافة'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Total Summary */}
                    {expenses.length > 0 && (
                        <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-xl p-4 mb-6 text-white">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <DollarSign className="w-5 h-5" />
                                    <span className="font-medium">إجمالي المصاريف</span>
                                </div>
                                <span className="text-2xl font-bold">{totalExpenses.toLocaleString('en-US')} IQD</span>
                            </div>
                        </div>
                    )}

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gradient-to-r from-orange-100 to-orange-50">
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800 rounded-tr-xl">#</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">الوصف</th>
                                    <th className="px-4 py-3 text-right text-sm font-semibold text-wheat-800">المبلغ (IQD)</th>
                                    <th className="px-4 py-3 text-center text-sm font-semibold text-wheat-800 rounded-tl-xl">إجراءات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {expenses.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-8 text-center text-wheat-500">
                                            لا توجد مصاريف مضافة. قم بإضافة مصروف جديد.
                                        </td>
                                    </tr>
                                ) : (
                                    expenses.map((expense, index) => (
                                        <motion.tr
                                            key={expense.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="border-b border-wheat-100 hover:bg-orange-50/50 transition-colors"
                                        >
                                            <td className="px-4 py-3 text-wheat-700">{index + 1}</td>
                                            <td className="px-4 py-3 text-wheat-900 font-medium">{expense.description}</td>
                                            <td className="px-4 py-3 text-wheat-900">{expense.amount.toLocaleString('en-US')} IQD</td>
                                            <td className="px-4 py-3 text-center">
                                                <button
                                                    onClick={() => handleRemove(expense.id)}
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
