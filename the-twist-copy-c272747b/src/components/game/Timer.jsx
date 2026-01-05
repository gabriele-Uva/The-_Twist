import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Clock, AlertTriangle } from 'lucide-react';

export default function Timer({ duration, onComplete, paused = false, label = '' }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isWarning, setIsWarning] = useState(false);
  
  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);
  
  useEffect(() => {
    if (paused) return;
    
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [duration, paused, onComplete]);
  
  useEffect(() => {
    setIsWarning(timeLeft <= 10);
  }, [timeLeft]);
  
  const progress = (timeLeft / duration) * 100;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <div className="flex items-center justify-center gap-2 mb-2">
          {isWarning ? (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              <AlertTriangle className="w-4 h-4 text-red-400" />
            </motion.div>
          ) : (
            <Clock className="w-4 h-4 text-white/50" />
          )}
          <span className="text-sm text-white/50">{label}</span>
        </div>
      )}
      
      {/* Timer Display */}
      <div className="flex items-center justify-center gap-4 mb-3">
        <motion.div
          animate={isWarning ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 0.5, repeat: Infinity }}
          className={cn(
            "text-4xl font-bold font-mono tracking-wider",
            isWarning ? "text-red-400" : "text-white"
          )}
        >
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </motion.div>
      </div>
      
      {/* Progress Bar */}
      <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className={cn(
            "absolute inset-y-0 left-0 rounded-full",
            isWarning 
              ? "bg-gradient-to-r from-red-500 to-orange-500" 
              : "bg-gradient-to-r from-indigo-500 to-purple-500"
          )}
          initial={{ width: '100%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Pulse Effect when warning */}
        {isWarning && (
          <motion.div
            className="absolute inset-0 bg-red-400/30"
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        )}
      </div>
    </div>
  );
}