import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Users, RefreshCw, Search, Package, MapPin, AlertCircle, Loader2, Settings, Save, ChevronDown, ChevronUp, Printer } from 'lucide-react';
import WheatBackground from '../components/WheatBackground';
import { fetchAgents, Agent } from '../api/agents';
import { openPrintWindow } from '../utils/printUtils';

// Default credentials - stored in localStorage
const DEFAULT_COOKIES = 'cookiesession1=678B28C328F69C668E458A03BB36B065; ASP.NET_SessionId=aegxlx54u4qh3tnbbazfarnk';
const DEFAULT_FORM_DATA = '__EVENTTARGET=LinkButton3&__EVENTARGUMENT=&__VIEWSTATE=2w50Q028cjIxzI%2FgXGqgBbk4yjbdRi6dcgbkR3cwFmTXREI2Nz263TG2Nw0jD2ecnzLAyCeQQx450z0bn%2FXuLLGTDSfy4GVKfDMI6mSzibn%2FGfZupHn%2FKLmee9QdoEMyEK7W%2BSGcs8exBwUFElqOZbbq9qGBDn5kIukexzLX59uL8YvWrrOktdA1dWHK%2BT7IQTvaRqFAxt6Axi5wFh9U21Cx6OmPpobasRmix1l4EC1gWRvg3teARX94mbsNrf1W81BoSHXcQeMpB5r2MtXT7E6wVhVsCjuwwG7hXkvuFRJTFXZQ5SWXTci1J1LUM7Iaob9W5aAI98essjZ1iz7JZg%3D%3D&__VIEWSTATEGENERATOR=CBB64F4A&__EVENTVALIDATION=%2FwdEhg%2FSqEdSdvrSE7Yd%2Bt6v0vWi2I5m0bj11cLdcGpzNgA9PtUO%2B1lExkeTskYk1IlOyaY6jkeRTe%2FKAvs422txUuRVG5%2FMewge%2BwI%2BJwB3uOh%2BFhz1UKDNRLzIj6WvxJf1KoWE9WsFxkbBlO6%2F%2FQhXCYlTlUGKPnEjoN1f%2BdGI2IJeVueqwy9t%2FuDsAMLms8Q70d2uuYW3ikstySrvBkm0KOcnyeSHMSW27%2BIUg5%2BcqDl%2Bu8NrR%2FNDoa%2FkDlAoviYI9tNUp950ErZhxSZMBtAQiENyQKHcNe3f8hCa4ez3r42V7hL1CPpDFALNWsxlo5%2FSgPe7OlxQ3BbrqXQ2ToNpSowgEwbhUVrdHYwdyEKYCuI4V3to1G2jwErQGV1CKW8wOm%2B60WlQa9Q6HrejxpiBHi15Bazrs5KzrrMq9tFzN6gV77bF8XzRnz%2FgZC2%2BDHrr3jz4dhmIikNU%2FObMjNfSU0B4f2vEZ5e%2Fgrlvl1suew46GXGGsoK82BspNvicvF7MNzF2puwIFJ%2FxP9WjXw%3D%3D';

const AgentsPage = () => {
    const navigate = useNavigate();
    const [agents, setAgents] = useState<Agent[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [centerFilter, setCenterFilter] = useState<string>('all');
    const [showSettings, setShowSettings] = useState(false);
    const [cookies, setCookies] = useState(() => localStorage.getItem('agents_cookies') || DEFAULT_COOKIES);
    const [formData, setFormData] = useState(() => localStorage.getItem('agents_form_data') || DEFAULT_FORM_DATA);
    const [lastFetched, setLastFetched] = useState<string | null>(null);
    const [sortField, setSortField] = useState<keyof Agent | null>(null);
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

    const loadAgents = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchAgents(cookies, formData);
            if (data.error) {
                setError(data.error);
            } else {
                setAgents(data.agents);
                setLastFetched(new Date().toLocaleString('en-US'));
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع');
        } finally {
            setLoading(false);
        }
    }, [cookies, formData]);

    useEffect(() => {
        loadAgents();
    }, [loadAgents]);

    const saveSettings = () => {
        localStorage.setItem('agents_cookies', cookies);
        localStorage.setItem('agents_form_data', formData);
        setShowSettings(false);
        loadAgents();
    };

    // Get unique center names for filter
    const centerNames = [...new Set(agents.map(a => a.center_name))].filter(Boolean);

    // Filter and search
    const filteredAgents = agents.filter(agent => {
        const matchesSearch = searchTerm === '' ||
            agent.agent_name.includes(searchTerm) ||
            agent.center_name.includes(searchTerm) ||
            agent.address.includes(searchTerm) ||
            agent.agent_number.includes(searchTerm);
        const matchesCenter = centerFilter === 'all' || agent.center_name === centerFilter;
        return matchesSearch && matchesCenter;
    });

    // Sort
    const sortedAgents = [...filteredAgents].sort((a, b) => {
        if (!sortField) return 0;
        const aVal = a[sortField];
        const bVal = b[sortField];
        const numA = Number(aVal);
        const numB = Number(bVal);
        if (!isNaN(numA) && !isNaN(numB)) {
            return sortDirection === 'asc' ? numA - numB : numB - numA;
        }
        return sortDirection === 'asc'
            ? aVal.localeCompare(bVal, 'ar')
            : bVal.localeCompare(aVal, 'ar');
    });

    const handleSort = (field: keyof Agent) => {
        if (sortField === field) {
            setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    // Calculate total quantity
    const totalQuantity = filteredAgents.reduce((sum, a) => sum + (parseInt(a.quantity) || 0), 0);

    const SortIcon = ({ field }: { field: keyof Agent }) => {
        if (sortField !== field) return null;
        return sortDirection === 'asc'
            ? <ChevronUp className="w-3 h-3 inline-block mr-1" />
            : <ChevronDown className="w-3 h-3 inline-block mr-1" />;
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-wheat-50 via-white to-wheat-100" dir="rtl">
            <WheatBackground />

            <div className="relative z-10 min-h-screen flex flex-col">
                {/* Header */}
                <header className="pt-4 sm:pt-6 pb-3">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-between">
                            <motion.button
                                onClick={() => navigate('/')}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-2 text-wheat-700 hover:text-wheat-900 transition-colors"
                            >
                                <ArrowRight className="w-5 h-5" />
                                <span className="text-sm font-medium">الرئيسية</span>
                            </motion.button>

                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-3"
                            >
                                <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-br from-wheat-500 to-gold-600 shadow-lg">
                                    <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                </div>
                                <div className="text-left">
                                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gradient">الوكلاء</h1>
                                    <p className="text-xs sm:text-sm text-wheat-600">شبكة الوكلاء والموزعين</p>
                                </div>
                            </motion.div>

                            <div className="flex items-center gap-2">
                                <motion.button
                                    onClick={() => openPrintWindow({
                                        title: 'كشف الوكلاء',
                                        subtitle: 'شبكة الوكلاء والموزعين',
                                        accentColor: 'wheat',
                                        filters: [
                                            ...(searchTerm ? [{ label: 'بحث', value: searchTerm }] : []),
                                            ...(centerFilter !== 'all' ? [{ label: 'المركز', value: centerFilter }] : []),
                                        ],
                                        columns: [
                                            { header: '#', key: 'index', align: 'center' },
                                            { header: 'اسم الوكيل', key: 'agent_name' },
                                            { header: 'الكمية (كيس)', key: 'quantity', align: 'center' },
                                            { header: 'اسم المركز', key: 'center_name' },
                                            { header: 'التاريخ', key: 'date', align: 'center' },
                                            { header: 'العنوان', key: 'address' },
                                            { header: 'الناقل', key: 'carrier_name' },
                                        ],
                                        data: sortedAgents.map((a, i) => ({
                                            index: i + 1,
                                            agent_name: a.agent_name,
                                            quantity: parseInt(a.quantity).toLocaleString('en-US'),
                                            center_name: a.center_name,
                                            date: a.date,
                                            address: a.address,
                                            carrier_name: a.carrier_name,
                                        })),
                                        summaryCards: [
                                            { label: 'عدد الوكلاء', value: filteredAgents.length.toString() },
                                            { label: 'إجمالي الكمية', value: totalQuantity.toLocaleString('en-US') + ' كيس', color: 'highlight' },
                                            { label: 'المراكز', value: centerNames.length.toString() },
                                        ],
                                        footerTotals: [
                                            { label: 'المجموع', value: '' },
                                            { label: '', value: '' },
                                            { label: '', value: totalQuantity.toLocaleString('en-US') + ' كيس' },
                                            { label: '', value: '' },
                                            { label: '', value: '' },
                                            { label: '', value: '' },
                                            { label: '', value: '' },
                                        ],
                                    })}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="p-2 rounded-xl bg-white/70 hover:bg-white text-wheat-600 hover:text-wheat-800 transition-all shadow-sm hover:shadow-md"
                                    title="طباعة"
                                >
                                    <Printer className="w-5 h-5" />
                                </motion.button>
                                <motion.button
                                    onClick={() => setShowSettings(!showSettings)}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="p-2 rounded-xl bg-white/70 hover:bg-white text-wheat-600 hover:text-wheat-800 transition-all shadow-sm hover:shadow-md"
                                    title="الإعدادات"
                                >
                                    <Settings className="w-5 h-5" />
                                </motion.button>
                                <motion.button
                                    onClick={loadAgents}
                                    disabled={loading}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="p-2 rounded-xl bg-white/70 hover:bg-white text-wheat-600 hover:text-wheat-800 transition-all shadow-sm hover:shadow-md disabled:opacity-50"
                                    title="تحديث"
                                >
                                    <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Settings Panel */}
                <AnimatePresence>
                    {showSettings && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="container mx-auto px-4 pb-4">
                                <div className="glass rounded-2xl p-4 sm:p-6 space-y-4">
                                    <h3 className="text-lg font-bold text-wheat-800 flex items-center gap-2">
                                        <Settings className="w-5 h-5" />
                                        إعدادات الاتصال
                                    </h3>
                                    <div>
                                        <label className="block text-sm font-medium text-wheat-700 mb-1">الكوكيز (Cookies)</label>
                                        <textarea
                                            value={cookies}
                                            onChange={(e) => setCookies(e.target.value)}
                                            className="w-full p-3 rounded-xl border border-wheat-200 bg-white/80 text-wheat-800 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-wheat-400 focus:border-transparent"
                                            rows={2}
                                            dir="ltr"
                                            placeholder="cookiesession1=...; ASP.NET_SessionId=..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-wheat-700 mb-1">بيانات النموذج (Form Data)</label>
                                        <textarea
                                            value={formData}
                                            onChange={(e) => setFormData(e.target.value)}
                                            className="w-full p-3 rounded-xl border border-wheat-200 bg-white/80 text-wheat-800 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-wheat-400 focus:border-transparent"
                                            rows={3}
                                            dir="ltr"
                                            placeholder="__EVENTTARGET=LinkButton3&..."
                                        />
                                    </div>
                                    <button
                                        onClick={saveSettings}
                                        className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-wheat-600 to-gold-600 text-white rounded-xl font-medium hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                                    >
                                        <Save className="w-4 h-4" />
                                        حفظ وتحديث
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Stats Cards */}
                <div className="container mx-auto px-4 pb-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="glass rounded-2xl p-4 text-center"
                        >
                            <div className="flex items-center justify-center gap-2 mb-1">
                                <Users className="w-4 h-4 text-wheat-600" />
                                <span className="text-xs text-wheat-500">عدد الوكلاء</span>
                            </div>
                            <p className="text-2xl font-bold text-wheat-800">{filteredAgents.length}</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                            className="glass rounded-2xl p-4 text-center"
                        >
                            <div className="flex items-center justify-center gap-2 mb-1">
                                <Package className="w-4 h-4 text-wheat-600" />
                                <span className="text-xs text-wheat-500">إجمالي الكمية</span>
                            </div>
                            <p className="text-2xl font-bold text-wheat-800">{totalQuantity.toLocaleString('en-US')}</p>
                            <p className="text-xs text-wheat-500">كيس</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass rounded-2xl p-4 text-center"
                        >
                            <div className="flex items-center justify-center gap-2 mb-1">
                                <MapPin className="w-4 h-4 text-wheat-600" />
                                <span className="text-xs text-wheat-500">المراكز</span>
                            </div>
                            <p className="text-2xl font-bold text-wheat-800">{centerNames.length}</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="glass rounded-2xl p-4 text-center"
                        >
                            <div className="flex items-center justify-center gap-2 mb-1">
                                <RefreshCw className="w-4 h-4 text-wheat-600" />
                                <span className="text-xs text-wheat-500">آخر تحديث</span>
                            </div>
                            <p className="text-sm font-medium text-wheat-700">{lastFetched || '---'}</p>
                        </motion.div>
                    </div>
                </div>

                {/* Search and Filter Bar */}
                <div className="container mx-auto px-4 pb-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row gap-3"
                    >
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wheat-400" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="بحث بالاسم، المركز، العنوان..."
                                className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-wheat-200 bg-white/80 text-wheat-800 text-sm focus:outline-none focus:ring-2 focus:ring-wheat-400 focus:border-transparent placeholder:text-wheat-400"
                            />
                        </div>

                        {/* Center Filter */}
                        <select
                            value={centerFilter}
                            onChange={(e) => setCenterFilter(e.target.value)}
                            className="px-4 py-2.5 rounded-xl border border-wheat-200 bg-white/80 text-wheat-800 text-sm focus:outline-none focus:ring-2 focus:ring-wheat-400 focus:border-transparent min-w-[180px]"
                        >
                            <option value="all">جميع المراكز</option>
                            {centerNames.map(name => (
                                <option key={name} value={name}>{name}</option>
                            ))}
                        </select>
                    </motion.div>
                </div>

                {/* Main Content */}
                <main className="flex-1 container mx-auto px-4 pb-8">
                    {/* Loading State */}
                    {loading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center py-20 gap-4"
                        >
                            <Loader2 className="w-12 h-12 text-wheat-500 animate-spin" />
                            <p className="text-wheat-600 font-medium">جاري جلب بيانات الوكلاء...</p>
                        </motion.div>
                    )}

                    {/* Error State */}
                    {error && !loading && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col items-center justify-center py-16 gap-4"
                        >
                            <div className="p-4 rounded-full bg-red-50">
                                <AlertCircle className="w-10 h-10 text-red-400" />
                            </div>
                            <p className="text-red-600 font-medium text-center">{error}</p>
                            <p className="text-wheat-500 text-sm text-center max-w-md">
                                تأكد من صحة الكوكيز وبيانات النموذج في الإعدادات، ثم حاول مرة أخرى
                            </p>
                            <button
                                onClick={() => setShowSettings(true)}
                                className="px-6 py-2 bg-wheat-100 text-wheat-700 rounded-xl font-medium hover:bg-wheat-200 transition-colors"
                            >
                                فتح الإعدادات
                            </button>
                        </motion.div>
                    )}

                    {/* Data Grid */}
                    {!loading && !error && sortedAgents.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 }}
                            className="glass rounded-2xl overflow-hidden shadow-xl"
                        >
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="bg-gradient-to-r from-wheat-600 to-gold-600 text-white">
                                            <th className="px-3 py-3.5 text-right font-semibold text-xs sm:text-sm whitespace-nowrap">#</th>
                                            <th
                                                className="px-3 py-3.5 text-right font-semibold text-xs sm:text-sm whitespace-nowrap cursor-pointer hover:bg-white/10 transition-colors"
                                                onClick={() => handleSort('agent_name')}
                                            >
                                                <SortIcon field="agent_name" />
                                                اسم الوكيل
                                            </th>
                                            <th
                                                className="px-3 py-3.5 text-right font-semibold text-xs sm:text-sm whitespace-nowrap cursor-pointer hover:bg-white/10 transition-colors"
                                                onClick={() => handleSort('quantity')}
                                            >
                                                <SortIcon field="quantity" />
                                                الكمية (كيس)
                                            </th>
                                            <th
                                                className="px-3 py-3.5 text-right font-semibold text-xs sm:text-sm whitespace-nowrap cursor-pointer hover:bg-white/10 transition-colors"
                                                onClick={() => handleSort('center_name')}
                                            >
                                                <SortIcon field="center_name" />
                                                اسم المركز
                                            </th>
                                            <th
                                                className="px-3 py-3.5 text-right font-semibold text-xs sm:text-sm whitespace-nowrap cursor-pointer hover:bg-white/10 transition-colors hidden md:table-cell"
                                                onClick={() => handleSort('date')}
                                            >
                                                <SortIcon field="date" />
                                                التاريخ
                                            </th>
                                            <th className="px-3 py-3.5 text-right font-semibold text-xs sm:text-sm whitespace-nowrap hidden lg:table-cell">
                                                العنوان
                                            </th>
                                            <th className="px-3 py-3.5 text-right font-semibold text-xs sm:text-sm whitespace-nowrap hidden xl:table-cell">
                                                الناقل
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {sortedAgents.map((agent, index) => (
                                            <motion.tr
                                                key={`${agent.number}-${index}`}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.02 * index }}
                                                className={`border-b border-wheat-100 hover:bg-wheat-50/80 transition-colors ${index % 2 === 0 ? 'bg-white/40' : 'bg-wheat-50/30'
                                                    }`}
                                            >
                                                <td className="px-3 py-3 text-wheat-400 font-mono text-xs">{index + 1}</td>
                                                <td className="px-3 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-wheat-400 to-gold-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                                            {agent.agent_name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-wheat-900 text-xs sm:text-sm">{agent.agent_name}</p>
                                                            <p className="text-[10px] text-wheat-400 md:hidden">{agent.date}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-3 py-3">
                                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-wheat-100 to-gold-100 text-wheat-800 font-bold text-xs sm:text-sm">
                                                        <Package className="w-3 h-3" />
                                                        {parseInt(agent.quantity).toLocaleString('en-US')}
                                                    </span>
                                                </td>
                                                <td className="px-3 py-3">
                                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-xs font-medium">
                                                        <MapPin className="w-3 h-3" />
                                                        {agent.center_name}
                                                    </span>
                                                </td>
                                                <td className="px-3 py-3 text-wheat-600 text-xs hidden md:table-cell whitespace-nowrap" dir="ltr">
                                                    {agent.date}
                                                </td>
                                                <td className="px-3 py-3 text-wheat-600 text-xs hidden lg:table-cell max-w-[200px] truncate" title={agent.address}>
                                                    {agent.address}
                                                </td>
                                                <td className="px-3 py-3 text-wheat-600 text-xs hidden xl:table-cell max-w-[180px] truncate" title={agent.carrier_name}>
                                                    {agent.carrier_name}
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                    {/* Table Footer - Totals */}
                                    <tfoot>
                                        <tr className="bg-gradient-to-r from-wheat-100 to-gold-100 border-t-2 border-wheat-300">
                                            <td className="px-3 py-3" colSpan={2}>
                                                <span className="font-bold text-wheat-800 text-sm">المجموع</span>
                                            </td>
                                            <td className="px-3 py-3">
                                                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-wheat-600 to-gold-600 text-white font-bold text-sm shadow-md">
                                                    <Package className="w-3.5 h-3.5" />
                                                    {totalQuantity.toLocaleString('en-US')} كيس
                                                </span>
                                            </td>
                                            <td className="px-3 py-3 text-wheat-600 text-xs font-medium" colSpan={4}>
                                                {filteredAgents.length} وكيل في {centerNames.length > 0 ? `${centerNames.length} مركز` : '---'}
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </motion.div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && agents.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col items-center justify-center py-20 gap-4"
                        >
                            <div className="p-6 rounded-full bg-wheat-100">
                                <Users className="w-12 h-12 text-wheat-400" />
                            </div>
                            <p className="text-wheat-600 font-medium">لا توجد بيانات وكلاء</p>
                            <p className="text-wheat-400 text-sm text-center max-w-md">
                                تأكد من الاتصال بالخادم وصحة بيانات الجلسة
                            </p>
                        </motion.div>
                    )}

                    {/* No search results */}
                    {!loading && !error && agents.length > 0 && sortedAgents.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center py-16 gap-3"
                        >
                            <Search className="w-10 h-10 text-wheat-300" />
                            <p className="text-wheat-500">لا توجد نتائج مطابقة للبحث</p>
                        </motion.div>
                    )}
                </main>

                {/* Footer */}
                <footer className="py-4 text-center">
                    <p className="text-wheat-600 text-xs">
                        © {new Date().getFullYear()} النبراس - نظام إدارة الوكلاء
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default AgentsPage;
