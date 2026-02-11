import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface NavigationButtonProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  gradient: string;
  index: number;
}

const NavigationButton = ({
  title,
  description,
  icon: Icon,
  path,
  gradient,
  index,
}: NavigationButtonProps) => {
  const navigate = useNavigate();

  return (
    <motion.button
      onClick={() => navigate(path)}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: 0.2 + index * 0.1,
        ease: 'easeOut',
      }}
      className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white shadow-lg hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-1 active:scale-[0.98] transition-all duration-150 ease-out"
    >
      {/* Background Gradient Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-150`} />

      {/* Content */}
      <div className="relative p-5 sm:p-8 md:p-10 flex flex-col items-center text-center">
        {/* Icon Container */}
        <div className={`mb-4 sm:mb-6 p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-gradient-to-br ${gradient} shadow-lg group-hover:scale-105 transition-transform duration-150`}>
          <Icon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" />
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-wheat-900 mb-2 sm:mb-3 group-hover:text-wheat-700 transition-colors duration-150">
          {title}
        </h2>

        {/* Description */}
        <p className="text-wheat-600 text-sm sm:text-base md:text-lg leading-relaxed">
          {description}
        </p>

        {/* Arrow Indicator */}
        <div className="mt-4 sm:mt-6 flex items-center gap-2 text-wheat-500 group-hover:text-wheat-700 transition-colors duration-150">
          <span className="text-xs sm:text-sm font-medium">انتقل الآن</span>
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 transform rotate-180 group-hover:-translate-x-2 transition-transform duration-150"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </div>
      </div>

      {/* Bottom Border Gradient */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-150 origin-right`} />
    </motion.button>
  );
};

export default NavigationButton;
