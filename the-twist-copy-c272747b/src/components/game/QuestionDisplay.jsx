import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Timer from './Timer';
import { CheckCircle2, Clock } from 'lucide-react';

export default function QuestionDisplay({ 
  question, 
  role, 
  onAnswer, 
  hasAnswered,
  answerTime,
  playersAnswered,
  totalPlayers
}) {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const displayQuestion = role === 'impostor' ? question.impostor : question.civilian;
  const choices = ['A', 'B', 'C', 'D'];

  const handleSelect = (index) => {
    if (isLocked || hasAnswered) return;
    setSelectedAnswer(index);
    setShowConfirm(true);
  };

  const handleConfirm = () => {
    if (selectedAnswer === null || isLocked) return;
    setIsLocked(true);
    onAnswer(selectedAnswer);
  };

  const handleTimeUp = () => {
    if (!hasAnswered && !isLocked && selectedAnswer !== null) {
      handleConfirm();
    } else if (!hasAnswered && !isLocked) {
      const random = Math.floor(Math.random() * 4);
      onAnswer(random);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Role Badge */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex justify-center mb-6"
      >
        <div className={cn(
          "px-6 py-3 rounded-full border-2",
          role === 'civilian' 
            ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-400" 
            : "bg-red-500/20 border-red-500/50 text-red-400"
        )}>
          <span className="font-bold text-lg">
            {role === 'civilian' ? '👤 You are a Civilian' : '🎭 You are the Impostor'}
          </span>
        </div>
      </motion.div>

      {/* Header with Timer */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
        >
          <Clock className="w-5 h-5 text-cyan-400" />
          <span className="text-white font-medium">
            ✓ {playersAnswered}/{totalPlayers} answered
          </span>
        </motion.div>

        <Timer
          duration={answerTime}
          onComplete={handleTimeUp}
          label="Time to Answer"
        />
      </div>

      {/* Question */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 p-8 mb-6"
      >
        <div className={cn(
          "inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4",
          role === 'impostor' ? "bg-red-500/30 text-red-300" : "bg-cyan-500/30 text-cyan-300"
        )}>
          {role === 'impostor' ? '⚠️ YOUR Question (Different from others!)' : '📝 YOUR Question'}
        </div>
        
        <h2 className="text-3xl font-bold text-white">
          {displayQuestion}
        </h2>
      </motion.div>

      {/* Answer Choices */}
      <div className="grid grid-cols-1 gap-3 mb-6">
        {question.choices.map((choice, index) => (
          <motion.button
            key={index}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleSelect(index)}
            disabled={isLocked || hasAnswered}
            whileHover={!isLocked && !hasAnswered ? { scale: 1.02, x: 5 } : {}}
            whileTap={!isLocked && !hasAnswered ? { scale: 0.98 } : {}}
            className={cn(
              "p-5 rounded-2xl border-2 transition-all text-left flex items-center gap-4",
              selectedAnswer === index
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/50"
                : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 text-white",
              (isLocked || hasAnswered) && selectedAnswer === index && "ring-2 ring-green-400",
              (isLocked || hasAnswered) && "cursor-not-allowed"
            )}
          >
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold border-2",
              selectedAnswer === index
                ? "bg-white/20 border-white/30 text-white"
                : "bg-white/10 border-white/20 text-white/70"
            )}>
              {choices[index]}
            </div>
            <span className="text-lg flex-1 font-medium">{choice}</span>
            {selectedAnswer === index && !isLocked && !hasAnswered && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center"
              >
                <div className="w-4 h-4 rounded-full bg-indigo-600" />
              </motion.div>
            )}
            {(isLocked || hasAnswered) && selectedAnswer === index && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-green-400 text-2xl"
              >
                ✓
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      {/* Confirm Button */}
      <AnimatePresence>
        {selectedAnswer !== null && !isLocked && !hasAnswered && showConfirm && (
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center gap-3"
          >
            <Button
              onClick={handleConfirm}
              size="lg"
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-xl px-16 py-7 shadow-lg shadow-green-500/30"
            >
              <CheckCircle2 className="w-6 h-6 mr-2" />
              Lock In Answer
            </Button>
            <p className="text-white/50 text-sm">⚠️ You won't be able to change this!</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Waiting Message */}
      {(hasAnswered || isLocked) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-green-500/20 border-2 border-green-500/50 backdrop-blur-sm">
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-3 h-3 rounded-full bg-green-400"
            />
            <span className="text-green-400 font-bold text-lg">
              Answer Locked! Waiting for others...
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}