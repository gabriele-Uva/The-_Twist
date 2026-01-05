import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getRoleInfo } from './gameLogic';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Sparkles } from 'lucide-react';

export default function RoleReveal({ role, secretWord, onReady }) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [stage, setStage] = useState(0);
  const roleInfo = getRoleInfo(role);

  useEffect(() => {
    const timer = setTimeout(() => setStage(1), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90">

      <div className="w-full max-w-md">
        <AnimatePresence mode="wait">
          {stage === 0 &&
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center">

              <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-4">

                <Sparkles className="w-full h-full text-indigo-400" />
              </motion.div>
              <p className="text-white/60 text-lg">Assigning roles...</p>
            </motion.div>
          }
          
          {stage === 1 &&
          <motion.div
            key="reveal"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 15 }}
            className="text-center">

              {/* Role Card */}
              <motion.div
              initial={{ rotateY: 180 }}
              animate={{ rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className={`relative p-8 rounded-3xl bg-gradient-to-br ${roleInfo.color} mb-6`}>

                <div className="absolute inset-0.5 rounded-3xl bg-slate-900/95 flex flex-col items-center justify-center p-6">
                  {/* Role Icon */}
                  <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6, type: "spring" }}
                  className="text-6xl mb-4">

                    {roleInfo.icon}
                  </motion.div>
                  
                  {/* Role Name */}
                  <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className={`text-3xl font-bold ${roleInfo.textColor} mb-2`}>

                    {roleInfo.name}
                  </motion.h2>
                  
                  {/* Description */}
                  <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }} className="text-white/70 mb-4 text-sm text-center">


                    {roleInfo.description}
                  </motion.p>
                </div>
              </motion.div>
              
              {/* Objective */}
              <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="text-white/50 mb-6">

                {roleInfo.objective}
              </motion.p>
              
              {/* Ready Button */}
              <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.6 }}>

                <Button
                onClick={onReady}
                size="lg"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-lg py-6">

                  I'm Ready!
                </Button>
              </motion.div>
            </motion.div>
          }
        </AnimatePresence>
      </div>
    </motion.div>);

}