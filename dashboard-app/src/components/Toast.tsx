import { useState, useEffect } from 'react';
import { Check, X, AlertTriangle, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  message: string;
  type: ToastType;
  duration?: number;
  onClose: () => void;
}

const Toast = ({ message, type, duration = 3000, onClose }: ToastProps) => {
  const [isVisible, setIsVisible] = useState(true);

  // Configure colors and icons based on toast type
  const config = {
    success: {
      bg: 'bg-green-100 dark:bg-green-900/30',
      border: 'border-green-500 dark:border-green-700',
      text: 'text-green-800 dark:text-green-300',
      icon: <Check className="w-5 h-5 text-green-500 dark:text-green-400" />
    },
    error: {
      bg: 'bg-red-100 dark:bg-red-900/30',
      border: 'border-red-500 dark:border-red-700',
      text: 'text-red-800 dark:text-red-300',
      icon: <X className="w-5 h-5 text-red-500 dark:text-red-400" />
    },
    warning: {
      bg: 'bg-yellow-100 dark:bg-yellow-900/30',
      border: 'border-yellow-500 dark:border-yellow-700',
      text: 'text-yellow-800 dark:text-yellow-300',
      icon: <AlertTriangle className="w-5 h-5 text-yellow-500 dark:text-yellow-400" />
    },
    info: {
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      border: 'border-blue-500 dark:border-blue-700',
      text: 'text-blue-800 dark:text-blue-300',
      icon: <Info className="w-5 h-5 text-blue-500 dark:text-blue-400" />
    }
  };

  useEffect(() => {
    // Automatically hide toast after duration
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Remove from DOM after animation completes
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div 
      className={`fixed top-5 right-5 z-50 flex items-center p-4 mb-4 max-w-xs text-sm rounded-lg border ${config[type].bg} ${config[type].border} ${config[type].text} transition-all duration-300 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`} 
      role="alert"
    >
      <div className="inline-flex items-center justify-center flex-shrink-0 mr-3">
        {config[type].icon}
      </div>
      <div className="flex-1">{message}</div>
      <button 
        type="button" 
        className={`ml-3 inline-flex items-center justify-center w-5 h-5 ${config[type].text} hover:opacity-75`}
        onClick={() => {
          setIsVisible(false);
          setTimeout(onClose, 300);
        }}
        aria-label="Close"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  );
};

export default Toast;
