import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { getAvatarById } from './avatars';
import { Crown, Bot, Wifi, WifiOff, Target, CheckCircle2 } from 'lucide-react';

export default function PlayerCard({ 
  player, 
  isHost = false, 
  isCurrent = false,
  isVoting = false,
  hasVoted = false,
  votesReceived = 0,
  onVote,
  disabled = false,
  showRole = false,
  isEliminated = false
}) {
  const avatar = getAvatarById(player.avatar);
  
  const roleColors = {
    civilian: 'ring-cyan-500 bg-cyan-500/20',
    impostor: 'ring-red-500 bg-red-500/20',
    mr_white: 'ring-purple-500 bg-purple-500/20'
  };
  
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ 
        scale: isEliminated ? 0.9 : 1, 
        opacity: isEliminated ? 0.5 : 1 
      }}
      whileHover={!disabled && !isEliminated ? { scale: 1.05 } : {}}
      whileTap={!disabled && !isEliminated ? { scale: 0.95 } : {}}
      onClick={() => !disabled && !isEliminated && onVote && onVote(player.id)}
      className={cn(
        "relative p-4 rounded-2xl transition-all duration-300 cursor-pointer",
        "bg-white/5 backdrop-blur-sm border border-white/10",
        isCurrent && "ring-2 ring-amber-400 bg-amber-500/10",
        isVoting && !disabled && "hover:bg-white/10 hover:border-white/20",
        disabled && "cursor-not-allowed opacity-60",
        isEliminated && "grayscale"
      )}
    >
      {/* Host Badge */}
      {isHost && (
        <div className="absolute -top-2 -right-2 p-1.5 bg-amber-500 rounded-full">
          <Crown className="w-3 h-3 text-white" />
        </div>
      )}
      
      {/* Bot Badge */}
      {player.is_bot && (
        <div className="absolute -top-2 -left-2 p-1.5 bg-slate-600 rounded-full">
          <Bot className="w-3 h-3 text-white" />
        </div>
      )}
      
      {/* Connection Status */}
      <div className="absolute top-2 right-2">
        {player.is_connected ? (
          <Wifi className="w-3 h-3 text-green-400" />
        ) : (
          <WifiOff className="w-3 h-3 text-red-400" />
        )}
      </div>
      
      {/* Avatar */}
      <div className={cn(
        "w-16 h-16 mx-auto rounded-full flex items-center justify-center text-3xl mb-3",
        "bg-gradient-to-br from-indigo-500/30 to-purple-600/30 border-2 border-white/20",
        showRole && roleColors[player.role]
      )}>
        {isEliminated ? '💀' : avatar.emoji}
      </div>
      
      {/* Name */}
      <p className={cn(
        "text-center font-medium text-white truncate",
        isEliminated && "line-through"
      )}>
        {player.name}
      </p>
      
      {/* Answer Choice */}
      {player.answer && player.answer !== '' && (
        <div className="text-center mt-2">
          <span className="px-2 py-1 rounded-md bg-indigo-500/30 text-indigo-300 text-xs font-bold border border-indigo-400/30">
            {String.fromCharCode(65 + parseInt(player.answer))}
          </span>
        </div>
      )}
      
      {/* Role (if revealed) */}
      {showRole && player.role && (
        <p className={cn(
          "text-center text-xs mt-1 font-semibold uppercase tracking-wide",
          player.role === 'civilian' && "text-cyan-400",
          player.role === 'impostor' && "text-red-400",
          player.role === 'mr_white' && "text-purple-400"
        )}>
          {player.role.replace('_', ' ')}
        </p>
      )}
      
      {/* Vote Indicator */}
      {isVoting && hasVoted && (
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2">
          <CheckCircle2 className="w-5 h-5 text-green-400" />
        </div>
      )}
      
      {/* Votes Received */}
      {votesReceived > 0 && (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-0.5 bg-red-500/90 rounded-full"
        >
          <Target className="w-3 h-3 text-white" />
          <span className="text-xs font-bold text-white">{votesReceived}</span>
        </motion.div>
      )}
      
      {/* Current Turn Indicator */}
      {isCurrent && (
        <motion.div
          className="absolute inset-0 rounded-2xl ring-2 ring-amber-400"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}