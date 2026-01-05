import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { getAvatarById } from './avatars';

export default function ChatMessage({ message, isOwn = false }) {
  const avatar = message.sender_id ? getAvatarById(message.avatar) : null;
  
  const getMessageTypeStyle = (type) => {
    switch (type) {
      case 'question':
        return 'border-l-amber-400 bg-amber-500/10';
      case 'answer':
        return 'border-l-cyan-400 bg-cyan-500/10';
      case 'system':
        return 'border-l-purple-400 bg-purple-500/10 italic';
      case 'elimination':
        return 'border-l-red-400 bg-red-500/10';
      default:
        return 'border-l-white/20 bg-white/5';
    }
  };
  
  if (message.type === 'system' || message.type === 'elimination') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "px-4 py-2 rounded-lg border-l-4 text-center",
          getMessageTypeStyle(message.type)
        )}
      >
        <p className={cn(
          "text-sm",
          message.type === 'elimination' ? 'text-red-400' : 'text-purple-300'
        )}>
          {message.content}
        </p>
      </motion.div>
    );
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, x: isOwn ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn(
        "flex gap-3",
        isOwn && "flex-row-reverse"
      )}
    >
      {/* Avatar */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-600/30 flex items-center justify-center text-xl border border-white/10">
        {avatar?.emoji || '👤'}
      </div>
      
      {/* Message Bubble */}
      <div className={cn(
        "flex-1 max-w-[80%]",
        isOwn && "flex flex-col items-end"
      )}>
        {/* Player Name */}
        <p className={cn(
          "text-xs text-white/50 mb-1",
          isOwn && "text-right"
        )}>
          {message.sender_name || message.playerName}
          {message.type === 'question' && (
            <span className="ml-2 text-amber-400">asked</span>
          )}
        </p>
        
        {/* Message Content */}
        <div className={cn(
          "px-4 py-3 rounded-2xl border-l-4",
          getMessageTypeStyle(message.type),
          isOwn ? "rounded-tr-none" : "rounded-tl-none"
        )}>
          <p className="text-white/90">{message.content}</p>
        </div>
        
        {/* Timestamp */}
        <p className={cn(
          "text-xs text-white/30 mt-1",
          isOwn && "text-right"
        )}>
          {new Date(message.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>
    </motion.div>
  );
}