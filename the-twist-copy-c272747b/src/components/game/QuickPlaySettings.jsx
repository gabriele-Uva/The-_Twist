import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { X } from 'lucide-react';
import { questionPacks } from './questionPacks';

export default function QuickPlaySettings({ onStart, onClose }) {
  const [settings, setSettings] = useState({
    question_pack: 'food',
    answer_time: 45,
    discussion_time: 90,
    voting_time: 30,
    rounds: 3,
    bot_difficulty: 'medium'
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl border border-white/20 p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Quick Play Settings</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-white/70">
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-6">
          {/* Question Pack */}
          <div>
            <Label className="text-white/70 mb-3 block">Question Theme</Label>
            <div className="grid grid-cols-2 gap-3">
              {Object.keys(questionPacks).map((packId) => {
                const pack = questionPacks[packId];
                const isSelected = settings.question_pack === packId;
                return (
                  <Button
                    key={packId}
                    variant={isSelected ? 'default' : 'outline'}
                    onClick={() => setSettings({ ...settings, question_pack: packId })}
                    className="h-auto py-4 px-4"
                  >
                    <span className="text-3xl mr-3">{pack.icon}</span>
                    <span className="text-sm">{pack.name}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Bot Difficulty */}
          <div>
            <Label className="text-white/70 mb-3 block">Bot Difficulty</Label>
            <div className="grid grid-cols-3 gap-3">
              {['easy', 'medium', 'hard'].map((difficulty) => (
                <Button
                  key={difficulty}
                  variant={settings.bot_difficulty === difficulty ? 'default' : 'outline'}
                  onClick={() => setSettings({ ...settings, bot_difficulty: difficulty })}
                  className="capitalize"
                >
                  {difficulty}
                </Button>
              ))}
            </div>
          </div>

          {/* Answer Time */}
          <div>
            <Label className="text-white/70 mb-3 block">Answer Time</Label>
            <div className="grid grid-cols-3 gap-3">
              {[30, 45, 60].map((time) => (
                <Button
                  key={time}
                  variant={settings.answer_time === time ? 'default' : 'outline'}
                  onClick={() => setSettings({ ...settings, answer_time: time })}
                >
                  {time}s
                </Button>
              ))}
            </div>
          </div>

          {/* Discussion Time */}
          <div>
            <Label className="text-white/70 mb-3 block">Discussion Time</Label>
            <div className="grid grid-cols-3 gap-3">
              {[60, 90, 120].map((time) => (
                <Button
                  key={time}
                  variant={settings.discussion_time === time ? 'default' : 'outline'}
                  onClick={() => setSettings({ ...settings, discussion_time: time })}
                >
                  {time}s
                </Button>
              ))}
            </div>
          </div>

          {/* Voting Time */}
          <div>
            <Label className="text-white/70 mb-3 block">Voting Time</Label>
            <div className="grid grid-cols-3 gap-3">
              {[20, 30, 45].map((time) => (
                <Button
                  key={time}
                  variant={settings.voting_time === time ? 'default' : 'outline'}
                  onClick={() => setSettings({ ...settings, voting_time: time })}
                >
                  {time}s
                </Button>
              ))}
            </div>
          </div>

          {/* Rounds */}
          <div>
            <Label className="text-white/70 mb-3 block">Number of Rounds</Label>
            <div className="grid grid-cols-3 gap-3">
              {[1, 3, 5].map((rounds) => (
                <Button
                  key={rounds}
                  variant={settings.rounds === rounds ? 'default' : 'outline'}
                  onClick={() => setSettings({ ...settings, rounds })}
                >
                  {rounds}
                </Button>
              ))}
            </div>
          </div>

          {/* Start Button */}
          <Button
            onClick={() => onStart(settings)}
            size="lg"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-lg py-6 mt-8"
          >
            Start Game with 5 Bots
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}