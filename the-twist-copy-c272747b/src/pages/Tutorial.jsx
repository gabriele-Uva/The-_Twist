import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import { ArrowLeft, Users, Eye, MessageSquare, Vote, Trophy } from 'lucide-react';

export default function Tutorial() {
  const steps = [
    {
      icon: Users,
      title: 'Join the Game',
      description: '3-24 players join a room. Each player receives a secret role.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Eye,
      title: 'Learn Your Role',
      description: 'Civilians see the secret word. The Impostor does not!',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: MessageSquare,
      title: 'Discuss & Deduce',
      description: 'Ask questions and give answers. Try to identify suspicious behavior without revealing the word.',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Vote,
      title: 'Vote to Eliminate',
      description: 'After discussion, vote for who you think is the Impostor.',
      color: 'from-red-500 to-rose-500'
    },
    {
      icon: Trophy,
      title: 'Win the Game',
      description: 'Civilians win by catching the Impostor. Impostor wins by surviving!',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const roles = [
    {
      emoji: '👤',
      name: 'Civilian',
      description: 'You know the secret word. Find the Impostor through questioning!',
      color: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400'
    },
    {
      emoji: '🎭',
      name: 'Impostor',
      description: 'You DON\'T know the word. Blend in by asking vague questions!',
      color: 'bg-red-500/20 border-red-500/30 text-red-400'
    },
    {
      emoji: '🃏',
      name: 'Mr. White',
      description: 'Wild card role! You don\'t know the word, but can win by guessing it correctly.',
      color: 'bg-purple-500/20 border-purple-500/30 text-purple-400'
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      
      <div className="relative z-10 min-h-screen p-6">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          <Link to={createPageUrl('Home')}>
            <Button variant="ghost" className="text-white hover:bg-white/10 mb-6">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </Link>

          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-white mb-2">How to Play</h1>
            <p className="text-white/60">Master the art of deception and deduction</p>
          </motion.div>
        </div>

        {/* Game Steps */}
        <div className="max-w-4xl mx-auto space-y-6 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {index + 1}. {step.title}
                  </h3>
                  <p className="text-white/70">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Roles */}
        <div className="max-w-4xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold text-white mb-6 text-center"
          >
            Player Roles
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-4">
            {roles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className={`p-6 rounded-2xl border ${role.color} text-center`}
              >
                <div className="text-4xl mb-3">{role.emoji}</div>
                <h3 className="text-xl font-semibold mb-2">{role.name}</h3>
                <p className="text-white/70 text-sm">{role.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30"
          >
            <h3 className="text-xl font-semibold text-amber-400 mb-4">💡 Pro Tips</h3>
            <ul className="space-y-2 text-white/80">
              <li>• <strong>As a Civilian:</strong> Ask specific questions without revealing the word</li>
              <li>• <strong>As the Impostor:</strong> Stay vague and mirror others' language</li>
              <li>• <strong>Watch behavior:</strong> Look for hesitation, contradictions, or overly generic answers</li>
              <li>• <strong>Don't be obvious:</strong> Being too specific or too vague can expose you</li>
              <li>• <strong>Work together:</strong> Civilians should coordinate to catch the Impostor</li>
            </ul>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="max-w-4xl mx-auto mt-12 text-center"
        >
          <Link to={createPageUrl('Home')}>
            <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500">
              Ready to Play!
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}