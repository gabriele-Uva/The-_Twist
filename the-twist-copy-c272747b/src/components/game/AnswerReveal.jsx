import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { getAvatarById } from './avatars';
import { Target, TrendingUp, AlertTriangle } from 'lucide-react';

export default function AnswerReveal({ players, question, onContinue }) {
  const choices = ['A', 'B', 'C', 'D'];
  const activePlayers = players.filter(p => !p.is_eliminated);
  
  // Calculate answer distribution
  const answerCounts = [0, 0, 0, 0];
  activePlayers.forEach(player => {
    if (player.answer) {
      const answerIndex = parseInt(player.answer, 10);
      if (!isNaN(answerIndex) && answerIndex >= 0 && answerIndex < 4) {
        answerCounts[answerIndex]++;
      }
    }
  });

  const maxCount = Math.max(...answerCounts);
  const minCount = Math.min(...answerCounts.filter(c => c > 0));
  
  // Find outliers (players who picked unique or rare answers)
  const outlierThreshold = activePlayers.length <= 4 ? 1 : 2;
  const suspiciousAnswers = answerCounts
    .map((count, index) => ({ index, count }))
    .filter(({ count }) => count > 0 && count <= outlierThreshold)
    .map(({ index }) => index);

  const isSuspicious = (answerIndex) => suspiciousAnswers.includes(answerIndex);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Question Display */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-sm rounded-3xl border-2 border-indigo-500/30 p-8 mb-8"
      >
        <motion.h2 
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="text-3xl font-bold text-white text-center mb-4 flex items-center justify-center gap-3"
        >
          <span>📊</span> The Results Are In!
        </motion.h2>
        <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
          <p className="text-lg text-white/70 text-center mb-2">The question was:</p>
          <p className="text-2xl text-cyan-400 text-center font-bold">
            {question.civilian}
          </p>
        </div>
      </motion.div>

      {/* Answer Statistics */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
      >
        {question.choices.map((choice, index) => {
          const count = answerCounts[index];
          const percentage = activePlayers.length > 0 ? (count / activePlayers.length) * 100 : 0;
          const isPopular = count === maxCount && maxCount > 1;
          const isRare = isSuspicious(index);
          
          return (
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className={cn(
                "backdrop-blur-sm rounded-2xl border-2 p-5 relative overflow-hidden",
                isRare && count > 0 ? "bg-red-500/20 border-red-500/50" : "bg-white/5 border-white/20",
                isPopular && "bg-green-500/10 border-green-500/30"
              )}
            >
              {isRare && count > 0 && (
                <div className="absolute top-2 right-2">
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="text-2xl"
                  >
                    👀
                  </motion.span>
                </div>
              )}
              
              {isPopular && (
                <div className="absolute top-2 right-2">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
              )}
              
              <div className="flex items-center gap-4 mb-3">
                <div className={cn(
                  "w-14 h-14 rounded-xl flex items-center justify-center font-bold text-2xl border-2",
                  isRare && count > 0 ? "bg-red-500/30 border-red-400 text-red-300" :
                  isPopular ? "bg-green-500/30 border-green-400 text-green-300" :
                  "bg-white/10 border-white/30 text-white"
                )}>
                  {choices[index]}
                </div>
                <div className="flex-1">
                  <span className="text-white font-semibold text-lg block">{choice}</span>
                  <span className={cn(
                    "text-sm font-bold",
                    isRare && count > 0 ? "text-red-400" :
                    isPopular ? "text-green-400" :
                    "text-cyan-400"
                  )}>
                    {count} player{count !== 1 ? 's' : ''} • {percentage.toFixed(0)}%
                  </span>
                </div>
              </div>
              
              <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.8, ease: "easeOut" }}
                  className={cn(
                    "h-full rounded-full",
                    isRare && count > 0 ? "bg-gradient-to-r from-red-500 to-pink-500" :
                    isPopular ? "bg-gradient-to-r from-green-500 to-emerald-500" :
                    "bg-gradient-to-r from-cyan-500 to-blue-500"
                  )}
                />
              </div>
              
              {isRare && count > 0 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="text-red-400 text-xs mt-2 font-semibold flex items-center gap-1"
                >
                  <AlertTriangle className="w-3 h-3" />
                  Suspicious! Very few picked this
                </motion.p>
              )}
              
              {isPopular && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="text-green-400 text-xs mt-2 font-semibold"
                >
                  ✓ Most popular choice
                </motion.p>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Player Answers Grid */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/20 p-8"
      >
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <span>👥</span> Everyone's Answers
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {activePlayers.map((player, index) => {
            const avatar = getAvatarById(player.avatar);
            const answerIndex = player.answer ? parseInt(player.answer, 10) : null;
            const isPlayerSuspicious = answerIndex !== null && !isNaN(answerIndex) && isSuspicious(answerIndex);
            
            return (
              <motion.div
                key={player.id}
                initial={{ scale: 0, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.05, type: "spring" }}
                className={cn(
                  "rounded-2xl p-4 text-center border-2 relative",
                  isPlayerSuspicious 
                    ? "bg-red-500/20 border-red-500/50" 
                    : "bg-white/5 border-white/10"
                )}
              >
                {isPlayerSuspicious && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                    transition={{ 
                      scale: { delay: 1 + index * 0.05 },
                      rotate: { repeat: Infinity, duration: 2, delay: 1 }
                    }}
                    className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-xl border-2 border-white shadow-lg"
                  >
                    👀
                  </motion.div>
                )}
                
                <div className="text-4xl mb-3">{avatar.emoji}</div>
                <p className="text-white font-bold text-sm mb-2 truncate">{player.name}</p>
                <div className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold border-2",
                  isPlayerSuspicious
                    ? "bg-red-500/30 border-red-400 text-red-200"
                    : "bg-indigo-500/30 border-indigo-400 text-indigo-200"
                )}>
                  <span className="text-lg">
                    {answerIndex !== null && !isNaN(answerIndex) ? choices[answerIndex] : '?'}
                  </span>
                </div>
                {isPlayerSuspicious && (
                  <p className="text-red-400 text-xs mt-2 font-bold">Suspicious!</p>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Detective Hint */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-2 border-amber-500/40 backdrop-blur-sm"
      >
        <div className="flex items-start gap-4">
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-4xl"
          >
            🕵️
          </motion.span>
          <div className="flex-1">
            <h4 className="text-amber-300 font-bold text-lg mb-2">Detective Tip:</h4>
            <p className="text-amber-200">
              Players marked with 👀 gave rare answers. They might have gotten a <strong>different question</strong>!
              Look for the Impostor who tried to blend in but answered suspiciously.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}