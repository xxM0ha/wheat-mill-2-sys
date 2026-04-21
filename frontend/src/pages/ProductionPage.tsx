import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    ArrowRight, Factory, RefreshCw, TrendingUp, TrendingDown,
    Calendar, Clock, BarChart3, Activity,
    Zap, Target, Award, Timer, Wifi, WifiOff, Search, Table, Download, Printer,
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, AreaChart, Area, Cell,
} from 'recharts';
import WheatBackground from '../components/WheatBackground';
import { fetchProductionData, ProductionData, fetchDailyRange, DailyRecord } from '../api/production';
import { openPrintWindow } from '../utils/printUtils';

const REFRESH_INTERVAL = 30000; // 30 seconds

const ProductionPage = () => {
    const navigate = useNavigate();
    const [data, setData] = useState<ProductionData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isLive, setIsLive] = useState(true);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
    const [countdown, setCountdown] = useState(30);
    const [deviceId] = useState(() =>
        localStorage.getItem('production_device_id') || '6445E28840680013'
    );
    const [activeChart, setActiveChart] = useState<'hourly' | 'daily' | 'monthly'>('hourly');
    const [pulseKey, setPulseKey] = useState(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Daily Grid state
    const [gridFromDate, setGridFromDate] = useState(() => {
        const d = new Date();
        d.setDate(d.getDate() - 6);
        return d.toISOString().split('T')[0];
    });
    const [gridToDate, setGridToDate] = useState(() => new Date().toISOString().split('T')[0]);
    const [gridData, setGridData] = useState<DailyRecord[]>([]);
    const [gridTotal, setGridTotal] = useState(0);
    const [gridLoading, setGridLoading] = useState(false);
    const [gridError, setGridError] = useState<string | null>(null);
    const [showGrid, setShowGrid] = useState(false);

    const loadGridData = useCallback(async () => {
        setGridLoading(true);
        setGridError(null);
        try {
            const result = await fetchDailyRange(gridFromDate, gridToDate, deviceId);
            if (result.error) {
                setGridError(result.error);
            } else {
                setGridData(result.data);
                setGridTotal(result.total);
            }
        } catch (err) {
            setGridError(err instanceof Error ? err.message : 'حدث خطأ');
        } finally {
            setGridLoading(false);
        }
    }, [gridFromDate, gridToDate, deviceId]);

    const getTodayDate = () => {
        const now = new Date();
        return now.toISOString().split('T')[0];
    };

    const loadData = useCallback(async (showLoading = false) => {
        if (showLoading) setLoading(true);
        try {
            const result = await fetchProductionData(getTodayDate(), deviceId);
            if (result.error) {
                setError(result.error);
            } else {
                setData(result);
                setError(null);
                setLastUpdated(new Date());
                setPulseKey(prev => prev + 1);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع');
        } finally {
            setLoading(false);
        }
    }, [deviceId]);

    // Initial load
    useEffect(() => {
        loadData(true);
    }, [loadData]);

    // Auto-refresh every 10 seconds
    useEffect(() => {
        if (!isLive) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            if (countdownRef.current) clearInterval(countdownRef.current);
            return;
        }

        setCountdown(30);
        intervalRef.current = setInterval(() => {
            loadData(false);
            setCountdown(30);
        }, REFRESH_INTERVAL);

        countdownRef.current = setInterval(() => {
            setCountdown(prev => (prev > 0 ? prev - 1 : 30));
        }, 1000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
            if (countdownRef.current) clearInterval(countdownRef.current);
        };
    }, [isLive, loadData]);



    // Find current hour production
    const currentHour = new Date().getHours();
    const currentHourProduction = data?.hourly_data?.[currentHour] ?? 0;
    const previousHourProduction = data?.hourly_data?.[currentHour - 1] ?? 0;
    const hourlyChange = currentHourProduction - previousHourProduction;

    // Yearly comparison
    const yearlyGrowth = data ? ((data.yearly_current - data.yearly_previous) / (data.yearly_previous || 1) * 100) : 0;

    // Find peak hour
    const peakHourIndex = data?.hourly_data ? data.hourly_data.indexOf(Math.max(...data.hourly_data)) : -1;
    const peakHourLabel = peakHourIndex >= 0 ? data?.hourly_labels[peakHourIndex] : '---';
    const peakHourValue = peakHourIndex >= 0 ? data?.hourly_data[peakHourIndex] : 0;

    // Chart data transforms
    const hourlyChartData = data ? data.hourly_labels.map((label, i) => ({
        time: label,
        production: data.hourly_data[i],
        isCurrent: i === currentHour,
    })) : [];

    const dailyChartData = data ? data.daily_labels.map((label, i) => ({
        date: label.slice(5), // MM-DD format
        fullDate: label,
        production: data.daily_data[i],
        isToday: label === getTodayDate(),
    })) : [];

    const monthlyChartData = data ? data.monthly_labels.map((label, i) => ({
        month: label,
        production: data.monthly_data[i],
    })) : [];

    // Custom tooltip
    const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass rounded-xl p-3 shadow-xl border border-wheat-200" dir="rtl">
                    <p className="text-wheat-600 text-xs mb-1">{label}</p>
                    <p className="text-wheat-900 font-bold text-lg">
                        {payload[0].value.toLocaleString('en-US')}
                        <span className="text-xs text-wheat-500 mr-1">كيس</span>
                    </p>
                </div>
            );
        }
        return null;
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
                                <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-br from-gold-600 to-wheat-700 shadow-lg">
                                    <Factory className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                </div>
                                <div className="text-left">
                                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gradient">الإنتاج</h1>
                                    <p className="text-xs sm:text-sm text-wheat-600">متابعة مباشرة</p>
                                </div>
                            </motion.div>

                            <div className="flex items-center gap-2">
                                {/* Live indicator */}
                                <motion.button
                                    onClick={() => setIsLive(!isLive)}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all shadow-sm ${isLive
                                        ? 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100'
                                        : 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                                        }`}
                                >
                                    {isLive ? (
                                        <>
                                            <Wifi className="w-3.5 h-3.5" />
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                            </span>
                                            <span className="hidden sm:inline">مباشر</span>
                                            <span className="text-[10px] opacity-70">{countdown}s</span>
                                        </>
                                    ) : (
                                        <>
                                            <WifiOff className="w-3.5 h-3.5" />
                                            <span className="hidden sm:inline">متوقف</span>
                                        </>
                                    )}
                                </motion.button>


                                <motion.button
                                    onClick={() => {
                                        if (gridData.length > 0) {
                                            openPrintWindow({
                                                title: 'سجل الإنتاج اليومي',
                                                subtitle: `من ${gridFromDate} إلى ${gridToDate}`,
                                                accentColor: 'wheat',
                                                columns: [
                                                    { header: '#', key: 'index', align: 'center' },
                                                    { header: 'التاريخ', key: 'date', align: 'center' },
                                                    { header: 'الكمية (كيس)', key: 'quantity', align: 'center' },
                                                ],
                                                data: gridData.map((row, i) => ({
                                                    index: i + 1,
                                                    date: row.date,
                                                    quantity: row.quantity.toLocaleString('en-US'),
                                                })),
                                                summaryCards: [
                                                    { label: 'عدد الأيام', value: gridData.length.toString() },
                                                    { label: 'الإجمالي', value: gridTotal.toLocaleString('en-US') + ' كيس', color: 'highlight' },
                                                    { label: 'المعدل اليومي', value: gridData.length > 0 ? Math.round(gridTotal / gridData.length).toLocaleString('en-US') + ' كيس' : '0' },
                                                ],
                                                footerTotals: [
                                                    { label: 'المجموع', value: '' },
                                                    { label: '', value: gridData.length + ' يوم' },
                                                    { label: '', value: gridTotal.toLocaleString('en-US') + ' كيس' },
                                                ],
                                            });
                                        } else if (data) {
                                            const todayData = data.hourly_labels.map((label, i) => ({
                                                index: i + 1,
                                                time: label,
                                                quantity: data.hourly_data[i].toLocaleString('en-US'),
                                            })).filter(d => parseInt(d.quantity.replace(/,/g, '')) > 0);
                                            openPrintWindow({
                                                title: 'إنتاج اليوم',
                                                subtitle: `تاريخ: ${getTodayDate()}`,
                                                accentColor: 'wheat',
                                                columns: [
                                                    { header: '#', key: 'index', align: 'center' },
                                                    { header: 'الساعة', key: 'time', align: 'center' },
                                                    { header: 'الكمية (كيس)', key: 'quantity', align: 'center' },
                                                ],
                                                data: todayData,
                                                summaryCards: [
                                                    { label: 'إنتاج اليوم', value: (data.daily_total || 0).toLocaleString('en-US') + ' كيس', color: 'highlight' },
                                                    { label: 'إنتاج هذا الشهر', value: (data.monthly_total || 0).toLocaleString('en-US') + ' كيس' },
                                                    { label: 'إنتاج هذه السنة', value: (data.yearly_current || 0).toLocaleString('en-US') + ' كيس' },
                                                ],
                                            });
                                        }
                                    }}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="p-2 rounded-xl bg-white/70 hover:bg-white text-wheat-600 hover:text-wheat-800 transition-all shadow-sm"
                                    title="طباعة"
                                >
                                    <Printer className="w-5 h-5" />
                                </motion.button>

                                <motion.button
                                    onClick={() => loadData(true)}
                                    disabled={loading}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="p-2 rounded-xl bg-white/70 hover:bg-white text-wheat-600 hover:text-wheat-800 transition-all shadow-sm disabled:opacity-50"
                                >
                                    <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </header>



                {/* Loading State */}
                {loading && !data && (
                    <div className="flex-1 flex items-center justify-center">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center gap-4"
                        >
                            <div className="relative">
                                <div className="w-16 h-16 rounded-full border-4 border-wheat-200 border-t-wheat-600 animate-spin" />
                                <Factory className="w-6 h-6 text-wheat-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            </div>
                            <p className="text-wheat-600 font-medium">جاري جلب بيانات الإنتاج...</p>
                        </motion.div>
                    </div>
                )}

                {/* Error State */}
                {error && !loading && !data && (
                    <div className="flex-1 flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center space-y-4"
                        >
                            <div className="p-4 rounded-full bg-red-50 inline-block">
                                <WifiOff className="w-10 h-10 text-red-400" />
                            </div>
                            <p className="text-red-600 font-medium">{error}</p>
                            <button
                                onClick={() => loadData(true)}
                                className="px-6 py-2 bg-wheat-100 text-wheat-700 rounded-xl font-medium hover:bg-wheat-200 transition-colors"
                            >
                                إعادة المحاولة
                            </button>
                        </motion.div>
                    </div>
                )}

                {/* Main Content */}
                {data && (
                    <main className="flex-1 container mx-auto px-4 pb-8 space-y-4">
                        {/* Stats Cards Row */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                            {/* Today's Total */}
                            <motion.div
                                key={`daily-${pulseKey}`}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="glass rounded-2xl p-4 sm:p-5 relative overflow-hidden group"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-green-400 to-green-600" />
                                <div className="flex items-start justify-between mb-2">
                                    <div className="p-2 rounded-lg bg-green-50">
                                        <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                                    </div>
                                    <span className="text-[10px] sm:text-xs text-wheat-400 flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        اليوم
                                    </span>
                                </div>
                                <motion.p
                                    key={`daily-val-${pulseKey}`}
                                    initial={{ scale: 1.1 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                    className="text-2xl sm:text-3xl font-black text-wheat-900"
                                >
                                    {data.daily_total.toLocaleString('en-US')}
                                </motion.p>
                                <p className="text-xs text-wheat-500 mt-1">كيس إنتاج اليوم</p>
                                {/* Current hour mini-stat */}
                                <div className="mt-2 pt-2 border-t border-wheat-100 flex items-center gap-1">
                                    <Activity className="w-3 h-3 text-wheat-400" />
                                    <span className="text-[10px] text-wheat-500">الساعة الحالية:</span>
                                    <span className="text-xs font-bold text-wheat-700">{currentHourProduction.toLocaleString('en-US')}</span>
                                    {hourlyChange !== 0 && (
                                        <span className={`text-[10px] flex items-center ${hourlyChange > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                            {hourlyChange > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                            {Math.abs(hourlyChange)}
                                        </span>
                                    )}
                                </div>
                            </motion.div>

                            {/* Weekly Total */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.05 }}
                                className="glass rounded-2xl p-4 sm:p-5 relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-400 to-blue-600" />
                                <div className="flex items-start justify-between mb-2">
                                    <div className="p-2 rounded-lg bg-blue-50">
                                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                                    </div>
                                    <span className="text-[10px] sm:text-xs text-wheat-400">أسبوعي</span>
                                </div>
                                <p className="text-2xl sm:text-3xl font-black text-wheat-900">
                                    {data.weekly_total.toLocaleString('en-US')}
                                </p>
                                <p className="text-xs text-wheat-500 mt-1">كيس هذا الأسبوع</p>
                            </motion.div>

                            {/* Monthly Total */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 }}
                                className="glass rounded-2xl p-4 sm:p-5 relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-wheat-400 to-wheat-600" />
                                <div className="flex items-start justify-between mb-2">
                                    <div className="p-2 rounded-lg bg-wheat-50">
                                        <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-wheat-600" />
                                    </div>
                                    <span className="text-[10px] sm:text-xs text-wheat-400">شهري</span>
                                </div>
                                <p className="text-2xl sm:text-3xl font-black text-wheat-900">
                                    {data.monthly_total.toLocaleString('en-US')}
                                </p>
                                <p className="text-xs text-wheat-500 mt-1">كيس هذا الشهر</p>
                            </motion.div>

                            {/* Yearly Comparison */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.15 }}
                                className="glass rounded-2xl p-4 sm:p-5 relative overflow-hidden"
                            >
                                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${yearlyGrowth >= 0 ? 'from-amber-400 to-amber-600' : 'from-red-400 to-red-600'}`} />
                                <div className="flex items-start justify-between mb-2">
                                    <div className={`p-2 rounded-lg ${yearlyGrowth >= 0 ? 'bg-amber-50' : 'bg-red-50'}`}>
                                        <Award className={`w-4 h-4 sm:w-5 sm:h-5 ${yearlyGrowth >= 0 ? 'text-amber-600' : 'text-red-600'}`} />
                                    </div>
                                    <span className={`text-[10px] sm:text-xs flex items-center gap-0.5 font-semibold ${yearlyGrowth >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                        {yearlyGrowth >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                        {Math.abs(yearlyGrowth).toFixed(1)}%
                                    </span>
                                </div>
                                <p className="text-2xl sm:text-3xl font-black text-wheat-900">
                                    {data.yearly_current.toLocaleString('en-US')}
                                </p>
                                <p className="text-xs text-wheat-500 mt-1">كيس هذا العام</p>
                                <div className="mt-2 pt-2 border-t border-wheat-100 flex items-center gap-1">
                                    <span className="text-[10px] text-wheat-400">العام السابق:</span>
                                    <span className="text-xs font-medium text-wheat-600">{data.yearly_previous.toLocaleString('en-US')}</span>
                                </div>
                            </motion.div>
                        </div>

                        {/* Peak Hour Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass rounded-2xl p-4 flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-yellow-50">
                                    <Target className="w-5 h-5 text-yellow-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-wheat-500">ذروة الإنتاج اليوم</p>
                                    <p className="text-sm font-bold text-wheat-800">
                                        الساعة {peakHourLabel} — {(peakHourValue ?? 0).toLocaleString('en-US')} كيس
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-wheat-400">
                                <Timer className="w-4 h-4" />
                                {lastUpdated && (
                                    <span>آخر تحديث: {lastUpdated.toLocaleTimeString('en-US')}</span>
                                )}
                            </div>
                        </motion.div>

                        {/* Chart Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="glass rounded-2xl p-4 sm:p-6"
                        >
                            {/* Chart Tabs */}
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex gap-1 bg-wheat-100/80 rounded-xl p-1">
                                    {([
                                        { key: 'hourly' as const, label: 'ساعي', icon: Clock },
                                        { key: 'daily' as const, label: 'يومي', icon: Calendar },
                                        { key: 'monthly' as const, label: 'شهري', icon: BarChart3 },
                                    ]).map(tab => (
                                        <button
                                            key={tab.key}
                                            onClick={() => setActiveChart(tab.key)}
                                            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${activeChart === tab.key
                                                ? 'bg-white text-wheat-800 shadow-md'
                                                : 'text-wheat-500 hover:text-wheat-700'
                                                }`}
                                        >
                                            <tab.icon className="w-3.5 h-3.5" />
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>
                                {isLive && activeChart === 'hourly' && (
                                    <span className="flex items-center gap-1.5 text-xs text-green-600 bg-green-50 px-3 py-1.5 rounded-lg">
                                        <span className="relative flex h-1.5 w-1.5">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                                        </span>
                                        تحديث مباشر
                                    </span>
                                )}
                            </div>

                            {/* Hourly Chart */}
                            {activeChart === 'hourly' && (
                                <div className="h-[300px] sm:h-[380px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={hourlyChartData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f0e6d2" />
                                            <XAxis
                                                dataKey="time"
                                                tick={{ fontSize: 10, fill: '#a0845c' }}
                                                axisLine={{ stroke: '#e0d4c0' }}
                                            />
                                            <YAxis
                                                tick={{ fontSize: 10, fill: '#a0845c' }}
                                                axisLine={{ stroke: '#e0d4c0' }}
                                            />
                                            <Tooltip content={<CustomTooltip />} />
                                            <Bar dataKey="production" radius={[4, 4, 0, 0]} maxBarSize={35}>
                                                {hourlyChartData.map((entry, index) => (
                                                    <Cell
                                                        key={`cell-${index}`}
                                                        fill={entry.isCurrent
                                                            ? '#16a34a'
                                                            : entry.production > 0
                                                                ? `rgba(196, 138, 47, ${0.4 + (entry.production / (Math.max(...(data?.hourly_data || [1])) || 1)) * 0.6})`
                                                                : '#e8e0d4'
                                                        }
                                                    />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            )}

                            {/* Daily Chart */}
                            {activeChart === 'daily' && (
                                <div className="h-[300px] sm:h-[380px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={dailyChartData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                                            <defs>
                                                <linearGradient id="dailyGrad" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#c48a2f" stopOpacity={0.4} />
                                                    <stop offset="95%" stopColor="#c48a2f" stopOpacity={0.05} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f0e6d2" />
                                            <XAxis
                                                dataKey="date"
                                                tick={{ fontSize: 11, fill: '#a0845c' }}
                                                axisLine={{ stroke: '#e0d4c0' }}
                                            />
                                            <YAxis
                                                tick={{ fontSize: 10, fill: '#a0845c' }}
                                                axisLine={{ stroke: '#e0d4c0' }}
                                            />
                                            <Tooltip content={<CustomTooltip />} />
                                            <Area
                                                type="monotone"
                                                dataKey="production"
                                                stroke="#c48a2f"
                                                strokeWidth={3}
                                                fill="url(#dailyGrad)"
                                                dot={{ r: 5, fill: '#c48a2f', stroke: '#fff', strokeWidth: 2 }}
                                                activeDot={{ r: 7, fill: '#e8bc5f', stroke: '#c48a2f', strokeWidth: 2 }}
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            )}

                            {/* Monthly Chart */}
                            {activeChart === 'monthly' && (
                                <div className="h-[300px] sm:h-[380px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={monthlyChartData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f0e6d2" />
                                            <XAxis
                                                dataKey="month"
                                                tick={{ fontSize: 10, fill: '#a0845c' }}
                                                axisLine={{ stroke: '#e0d4c0' }}
                                            />
                                            <YAxis
                                                tick={{ fontSize: 10, fill: '#a0845c' }}
                                                axisLine={{ stroke: '#e0d4c0' }}
                                            />
                                            <Tooltip content={<CustomTooltip />} />
                                            <Bar dataKey="production" radius={[6, 6, 0, 0]} maxBarSize={50}>
                                                {monthlyChartData.map((entry, index) => (
                                                    <Cell
                                                        key={`cell-${index}`}
                                                        fill={index === monthlyChartData.length - 1
                                                            ? '#c48a2f'
                                                            : `rgba(196, 138, 47, ${0.25 + (entry.production / (Math.max(...(data?.monthly_data || [1])) || 1)) * 0.5})`
                                                        }
                                                    />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            )}
                        </motion.div>

                        {/* Hourly Detail Grid - only on hourly tab */}
                        {activeChart === 'hourly' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="glass rounded-2xl p-4 sm:p-6"
                            >
                                <h3 className="text-sm font-bold text-wheat-800 mb-4 flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    تفاصيل الإنتاج لكل ساعة
                                </h3>
                                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-2">
                                    {data.hourly_labels.map((label, i) => {
                                        const val = data.hourly_data[i];
                                        const maxVal = Math.max(...data.hourly_data) || 1;
                                        const intensity = val / maxVal;
                                        const isCurrent = i === currentHour;

                                        return (
                                            <motion.div
                                                key={label}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.01 * i }}
                                                className={`relative rounded-xl p-2 text-center transition-all ${isCurrent
                                                    ? 'bg-green-50 ring-2 ring-green-400 shadow-md'
                                                    : val > 0
                                                        ? 'bg-wheat-50 hover:bg-wheat-100'
                                                        : 'bg-gray-50'
                                                    }`}
                                            >
                                                <p className={`text-[10px] font-medium ${isCurrent ? 'text-green-600' : 'text-wheat-400'}`}>
                                                    {label}
                                                </p>
                                                <p className={`text-sm font-bold mt-0.5 ${isCurrent ? 'text-green-700' : val > 0 ? 'text-wheat-800' : 'text-gray-300'
                                                    }`}>
                                                    {val.toLocaleString('en-US')}
                                                </p>
                                                {/* Mini bar */}
                                                <div className="mt-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${intensity * 100}%` }}
                                                        transition={{ duration: 0.5, delay: 0.02 * i }}
                                                        className={`h-full rounded-full ${isCurrent ? 'bg-green-500' : 'bg-wheat-500'}`}
                                                    />
                                                </div>
                                                {isCurrent && (
                                                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                                    </div>
                                                )}
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}

                        {/* Daily Grid Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 }}
                            className="glass rounded-2xl p-4 sm:p-6"
                        >
                            {/* Grid Header */}
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-sm font-bold text-wheat-800 flex items-center gap-2">
                                    <Table className="w-4 h-4" />
                                    سجل الإنتاج اليومي
                                </h3>
                                <button
                                    onClick={() => setShowGrid(!showGrid)}
                                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${showGrid
                                        ? 'bg-wheat-200 text-wheat-800'
                                        : 'bg-wheat-100 text-wheat-600 hover:bg-wheat-200'
                                        }`}
                                >
                                    {showGrid ? 'إخفاء' : 'عرض الجدول'}
                                </button>
                            </div>

                            <AnimatePresence>
                                {showGrid && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="overflow-hidden"
                                    >
                                        {/* Date Range Filter */}
                                        <div className="flex flex-wrap items-end gap-3 mb-4 p-4 bg-wheat-50/80 rounded-xl">
                                            <div className="flex-1 min-w-[140px]">
                                                <label className="block text-xs font-medium text-wheat-600 mb-1">من تاريخ</label>
                                                <input
                                                    type="date"
                                                    value={gridFromDate}
                                                    onChange={(e) => setGridFromDate(e.target.value)}
                                                    className="w-full p-2.5 rounded-lg border border-wheat-200 bg-white text-wheat-800 text-sm focus:outline-none focus:ring-2 focus:ring-wheat-400"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-[140px]">
                                                <label className="block text-xs font-medium text-wheat-600 mb-1">إلى تاريخ</label>
                                                <input
                                                    type="date"
                                                    value={gridToDate}
                                                    onChange={(e) => setGridToDate(e.target.value)}
                                                    className="w-full p-2.5 rounded-lg border border-wheat-200 bg-white text-wheat-800 text-sm focus:outline-none focus:ring-2 focus:ring-wheat-400"
                                                />
                                            </div>
                                            <button
                                                onClick={loadGridData}
                                                disabled={gridLoading}
                                                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-wheat-600 to-gold-600 text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                                            >
                                                {gridLoading ? (
                                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                                ) : (
                                                    <Search className="w-4 h-4" />
                                                )}
                                                {gridLoading ? 'جاري البحث...' : 'بحث'}
                                            </button>
                                        </div>

                                        {/* Grid Error */}
                                        {gridError && (
                                            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
                                                {gridError}
                                            </div>
                                        )}

                                        {/* Grid Loading */}
                                        {gridLoading && (
                                            <div className="flex items-center justify-center py-12">
                                                <div className="flex flex-col items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full border-3 border-wheat-200 border-t-wheat-600 animate-spin" />
                                                    <p className="text-wheat-500 text-sm">جاري جلب بيانات الإنتاج لكل يوم...</p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Grid Table */}
                                        {!gridLoading && gridData.length > 0 && (
                                            <div className="overflow-hidden rounded-xl border border-wheat-200">
                                                <table className="w-full">
                                                    <thead>
                                                        <tr className="bg-gradient-to-r from-wheat-100 to-wheat-50">
                                                            <th className="px-4 py-3 text-right text-xs font-bold text-wheat-700 w-12">#</th>
                                                            <th className="px-4 py-3 text-right text-xs font-bold text-wheat-700">
                                                                <div className="flex items-center gap-1.5">
                                                                    <Calendar className="w-3.5 h-3.5" />
                                                                    التاريخ
                                                                </div>
                                                            </th>
                                                            <th className="px-4 py-3 text-right text-xs font-bold text-wheat-700">
                                                                <div className="flex items-center gap-1.5">
                                                                    <BarChart3 className="w-3.5 h-3.5" />
                                                                    الكمية (كيس)
                                                                </div>
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {gridData.map((row, index) => {
                                                            const maxQty = Math.max(...gridData.map(r => r.quantity)) || 1;
                                                            const barWidth = (row.quantity / maxQty) * 100;
                                                            const isToday = row.date === getTodayDate();

                                                            return (
                                                                <motion.tr
                                                                    key={row.date}
                                                                    initial={{ opacity: 0, x: -10 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ delay: index * 0.03 }}
                                                                    className={`border-t border-wheat-100 transition-colors ${isToday
                                                                        ? 'bg-green-50/60 hover:bg-green-50'
                                                                        : index % 2 === 0
                                                                            ? 'bg-white hover:bg-wheat-50/50'
                                                                            : 'bg-wheat-50/30 hover:bg-wheat-50/60'
                                                                        }`}
                                                                >
                                                                    <td className="px-4 py-3 text-xs text-wheat-400 font-medium">
                                                                        {index + 1}
                                                                    </td>
                                                                    <td className="px-4 py-3">
                                                                        <div className="flex items-center gap-2">
                                                                            <span className={`text-sm font-medium ${isToday ? 'text-green-700' : 'text-wheat-800'
                                                                                }`}>
                                                                                {row.date}
                                                                            </span>
                                                                            {isToday && (
                                                                                <span className="text-[10px] px-1.5 py-0.5 bg-green-100 text-green-700 rounded-md font-medium">
                                                                                    اليوم
                                                                                </span>
                                                                            )}
                                                                        </div>
                                                                    </td>
                                                                    <td className="px-4 py-3">
                                                                        <div className="flex items-center gap-3">
                                                                            <span className={`text-sm font-bold min-w-[60px] ${row.quantity === 0 ? 'text-gray-300' : isToday ? 'text-green-700' : 'text-wheat-800'
                                                                                }`}>
                                                                                {row.quantity.toLocaleString('en-US')}
                                                                            </span>
                                                                            <div className="flex-1 h-2 bg-wheat-100 rounded-full overflow-hidden">
                                                                                <motion.div
                                                                                    initial={{ width: 0 }}
                                                                                    animate={{ width: `${barWidth}%` }}
                                                                                    transition={{ duration: 0.5, delay: index * 0.05 }}
                                                                                    className={`h-full rounded-full ${isToday ? 'bg-green-500' : 'bg-gradient-to-r from-wheat-400 to-wheat-600'
                                                                                        }`}
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                    </td>
                                                                </motion.tr>
                                                            );
                                                        })}
                                                    </tbody>
                                                    <tfoot>
                                                        <tr className="border-t-2 border-wheat-300 bg-gradient-to-r from-wheat-100 to-wheat-50">
                                                            <td className="px-4 py-3" colSpan={2}>
                                                                <span className="text-sm font-bold text-wheat-800 flex items-center gap-2">
                                                                    <Download className="w-4 h-4" />
                                                                    المجموع الكلي ({gridData.length} يوم)
                                                                </span>
                                                            </td>
                                                            <td className="px-4 py-3">
                                                                <span className="text-lg font-black text-wheat-900">
                                                                    {gridTotal.toLocaleString('en-US')}
                                                                </span>
                                                                <span className="text-xs text-wheat-500 mr-1">كيس</span>
                                                            </td>
                                                        </tr>
                                                    </tfoot>
                                                </table>
                                            </div>
                                        )}

                                        {/* No Data */}
                                        {!gridLoading && gridData.length === 0 && !gridError && (
                                            <div className="text-center py-8 text-wheat-400">
                                                <Table className="w-10 h-10 mx-auto mb-2 opacity-40" />
                                                <p className="text-sm">اختر نطاق التاريخ ثم اضغط "بحث"</p>
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </main>
                )}

                {/* Footer */}
                <footer className="py-4 text-center">
                    <p className="text-wheat-600 text-xs">
                        © {new Date().getFullYear()} النبراس - نظام متابعة الإنتاج
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default ProductionPage;
