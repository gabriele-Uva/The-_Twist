import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { getRoleInfo } from './gameLogic';
import { getAvatarById } from './avatars';
import { Trophy, Skull, Home, RotateCcw, Crown, Star, TrendingUp } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function GameResult({
  winner,
  reason,
  players,
  secretWord,
  currentPlayerId,
  xpGained = 0,
  onPlayAgain,
  onLeave
}) {
  const [showConfetti, setShowConfetti] = useState(false);
  const currentPlayer = players.find((p) => p.id === currentPlayerId);
  const isWinner = winner === 'civilians' && currentPlayer?.role === 'civilian' ||
  winner === 'impostor' && currentPlayer?.role === 'impostor' ||
  winner === 'mr_white' && currentPlayer?.role === 'mr_white';

  useEffect(() => {
    if (isWinner && !showConfetti) {
      setShowConfetti(true);
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#6366f1', '#8b5cf6', '#a855f7']
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#6366f1', '#8b5cf6', '#a855f7']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [isWinner, showConfetti]);

  const winnerInfo = {
    civilians: {
      title: 'Civilians Win!',
      subtitle: 'The Impostor has been caught!',
      icon: Trophy,
      color: 'from-cyan-500 to-blue-600'
    },
    impostor: {
      title: 'Impostor Wins!',
      subtitle: 'The Impostor escaped detection!',
      icon: Skull,
      color: 'from-red-500 to-pink-600'
    },
    mr_white: {
      title: 'Mr. White Wins!',
      subtitle: 'The wild card guessed correctly!',
      icon: Crown,
      color: 'from-purple-500 to-violet-600'
    }
  };

  const info = winnerInfo[winner] || winnerInfo.civilians;
  const Icon = info.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/95">

      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl py-8">
        {/* Result Header */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 12 }}
          className="text-center mb-8">

          <motion.div
            animate={{
              rotate: [0, -10, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={`inline-flex p-4 rounded-full bg-gradient-to-br ${info.color} mb-4`}>

            <Icon className="w-12 h-12 text-white" />
          </motion.div>
          
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-4xl font-bold text-white mb-2">

            {info.title}
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/60 text-lg">

            {reason || info.subtitle}
          </motion.p>
        </motion.div>
        
        {/* Secret Word Reveal */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 rounded-2xl p-6 border border-white/10 mb-6 text-center">

          <p className="text-white/50 text-sm mb-2">The question was:
          </p>
          <p className="text-3xl font-bold text-cyan-400">{secretWord}</p>
        </motion.div>
        
        {/* Personal Result */}
        <motion.div initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className={`p-6 rounded-2xl mb-6 text-center ${
        isWinner ? 'bg-green-500/20 border border-green-500/30' : 'bg-red-500/20 border border-red-500/30'}`
        }>

          <p className={`text-2xl font-bold mb-2 ${isWinner ? 'text-green-400' : 'text-red-400'}`}>
            {isWinner ? '🎉 You Won!' : '😔 You Lost'}
          </p>
          <p className="text-white/60">
            You were a {getRoleInfo(currentPlayer?.role).name}
          </p>
        </motion.div>
        
        {/* XP Gained */}
        {xpGained > 0 &&
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
          className="flex items-center justify-center gap-3 mb-6 p-4 rounded-xl bg-amber-500/20 border border-amber-500/30">

            <TrendingUp className="w-6 h-6 text-amber-400" />
            <span className="text-xl font-bold text-amber-400">+{xpGained} XP</span>
          </motion.div>
        }
        
        {/* Player Roles Reveal */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mb-8">

          <h3 className="text-lg font-semibold text-white/80 mb-4 text-center">All Players</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {players.map((player) => {
              const roleInfo = getRoleInfo(player.role);
              const avatar = getAvatarById(player.avatar);

              return (
                <motion.div
                  key={player.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + Math.random() * 0.3 }}
                  className={`p-3 rounded-xl ${roleInfo.bgColor} border border-white/10 text-center`}>

                  <div className="text-2xl mb-1">{player.is_eliminated ? '💀' : avatar.emoji}</div>
                  <p className="text-xs text-white font-medium truncate">{player.name}</p>
                  <p className={`text-xs ${roleInfo.textColor} font-semibold`}>
                    {roleInfo.name}
                  </p>
                </motion.div>);

            })}
          </div>
        </motion.div>
        
        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-3 justify-center">

          <Button
            size="lg"
            onClick={onLeave}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20">

            <Home className="w-5 h-5 mr-2" />
            Home
          </Button>
          
          <Button
            size="lg"
            onClick={onPlayAgain}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500">

            <RotateCcw className="w-5 h-5 mr-2" />
            Play Again
          </Button>
        </motion.div>
      </div>
      </div>
    </motion.div>);

}