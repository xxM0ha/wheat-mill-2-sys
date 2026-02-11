import { motion } from 'framer-motion';
import { ArrowRight, Wheat, FlaskConical, ChevronLeft, DollarSign, Users, Receipt, FileBarChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SubNavButtonProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    path: string;
    gradient: string;
    index: number;
}

const SubNavButton = ({ title, description, icon, path, gradient, index }: SubNavButtonProps) => {
    const navigate = useNavigate();

    return (
        <motion.button
            onClick={() => navigate(path)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
            className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-200 text-right w-full"
        >
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-200`} />

            <div className="relative p-6 sm:p-8 flex items-center gap-4 sm:gap-6">
                <div className={`p-4 rounded-xl bg-gradient-to-br ${gradient} shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                    {icon}
                </div>

                <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-wheat-900 mb-1 group-hover:text-wheat-700 transition-colors">
                        {title}
                    </h3>
                    <p className="text-sm sm:text-base text-wheat-600">
                        {description}
                    </p>
                </div>

                <div className="flex items-center gap-2 text-wheat-400 group-hover:text-wheat-600 transition-colors">
                    <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform duration-200" />
                </div>
            </div>

            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-right`} />
        </motion.button>
    );
};

export default function WheatBreakFeasibility() {
    const navigate = useNavigate();

    const subPages = [
        {
            title: 'إدخال شحنات كسر الحنطة',
            description: 'إدخال بيانات الشحنات من الكمية ونسبة الرطوبة',
            icon: <Wheat className="w-6 h-6 text-white" />,
            path: '/wheat-break-feasibility/shipments',
            gradient: 'from-wheat-500 to-wheat-700',
        },
        {
            title: 'بيانات النتائج',
            description: 'إدخال نسب الطحين والنخالة وحساب الكميات',
            icon: <FlaskConical className="w-6 h-6 text-white" />,
            path: '/wheat-break-feasibility/results',
            gradient: 'from-gold-500 to-gold-700',
        },
        {
            title: 'الأسعار والتكاليف',
            description: 'عرض الأسعار لجميع المكونات',
            icon: <DollarSign className="w-6 h-6 text-white" />,
            path: '/wheat-break-feasibility/prices',
            gradient: 'from-blue-500 to-blue-700',
        },
        {
            title: 'الرواتب',
            description: 'إدارة رواتب الموظفين',
            icon: <Users className="w-6 h-6 text-white" />,
            path: '/wheat-break-feasibility/wages',
            gradient: 'from-green-500 to-green-700',
        },
        {
            title: 'المصاريف',
            description: 'إدارة المصاريف والتكاليف الإضافية',
            icon: <Receipt className="w-6 h-6 text-white" />,
            path: '/wheat-break-feasibility/expenses',
            gradient: 'from-orange-500 to-orange-700',
        },
        {
            title: 'التقرير المالي',
            description: 'عرض تقرير الأرباح والخسائر الشامل',
            icon: <FileBarChart className="w-6 h-6 text-white" />,
            path: '/wheat-break-feasibility/report',
            gradient: 'from-purple-500 to-purple-700',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-wheat-50 via-white to-gold-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center gap-2 text-wheat-700 hover:text-wheat-900 transition-colors"
                        >
                            <ArrowRight className="w-5 h-5" />
                            <span>العودة للرئيسية</span>
                        </button>
                        <h1 className="text-xl sm:text-2xl font-bold text-wheat-900">
                            الجدوى الاقتصادية لكسر الحنطة
                        </h1>
                        <div className="w-24" />
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-8"
                >
                    <h2 className="text-2xl sm:text-3xl font-bold text-wheat-900 mb-2">
                        اختر القسم
                    </h2>
                    <p className="text-wheat-600">
                        حدد القسم الذي تريد الانتقال إليه
                    </p>
                </motion.div>

                <div className="max-w-2xl mx-auto space-y-4">
                    {subPages.map((page, index) => (
                        <SubNavButton
                            key={page.path}
                            title={page.title}
                            description={page.description}
                            icon={page.icon}
                            path={page.path}
                            gradient={page.gradient}
                            index={index}
                        />
                    ))}
                </div>
            </main>
        </div>
    );
}
