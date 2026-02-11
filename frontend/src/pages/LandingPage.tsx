import { motion } from 'framer-motion';
import { Wheat, TrendingUp, Users, Factory } from 'lucide-react';
import WheatBackground from '../components/WheatBackground';
import NavigationButton from '../components/NavigationButton';

const LandingPage = () => {
  const buttons = [
    {
      id: 1,
      title: 'الجدوى الاقتصادية لطحين الصفر',
      description: 'تحليل شامل للجدوى الاقتصادية لإنتاج طحين الصفر',
      icon: TrendingUp,
      path: '/zero-flour-feasibility',
      gradient: 'from-wheat-600 to-wheat-800',
    },
    {
      id: 2,
      title: 'الجدوى الاقتصادية لكسر الحنطة',
      description: 'دراسة تفصيلية للجدوى الاقتصادية لكسر الحنطة',
      icon: Wheat,
      path: '/wheat-break-feasibility',
      gradient: 'from-gold-500 to-gold-700',
    },
    {
      id: 3,
      title: 'الوكلاء',
      description: 'إدارة شبكة الوكلاء والموزعين المعتمدين',
      icon: Users,
      path: '/agents',
      gradient: 'from-wheat-500 to-gold-600',
    },
    {
      id: 4,
      title: 'الإنتاج',
      description: 'متابعة وإدارة عمليات الإنتاج اليومية',
      icon: Factory,
      path: '/production',
      gradient: 'from-gold-600 to-wheat-700',
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-wheat-50 via-white to-wheat-100">
      {/* Animated Background */}
      <WheatBackground />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="pt-6 sm:pt-8 pb-4">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center justify-center">
              {/* Logo */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="mb-3 sm:mb-4"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-wheat-400 to-wheat-600 rounded-full opacity-20 blur-xl" />
                  <div className="relative w-full h-full bg-gradient-to-br from-wheat-100 to-white rounded-full shadow-2xl flex items-center justify-center border-4 border-wheat-300">
                    <Wheat className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-wheat-700" />
                  </div>
                </div>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-7xl font-black text-gradient mb-1 sm:mb-2"
              >
                النبراس
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-lg sm:text-xl md:text-2xl text-wheat-700 font-medium"
              >
                مطحنة حنطة
              </motion.p>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="w-24 sm:w-32 h-1 bg-gradient-to-r from-transparent via-wheat-500 to-transparent mt-3 sm:mt-4"
              />
            </div>
          </div>
        </header>

        {/* Navigation Buttons */}
        <main className="flex-1 flex items-center justify-center px-3 sm:px-4 py-4 sm:py-8">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              {buttons.map((button, index) => (
                <NavigationButton
                  key={button.id}
                  {...button}
                  index={index}
                />
              ))}
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-4 sm:py-6 text-center">
          <p className="text-wheat-600 text-xs sm:text-sm">
            © {new Date().getFullYear()} النبراس - جميع الحقوق محفوظة
          </p>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
