import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import { ArrowLeft, Trophy, Award, Target, TrendingUp, LogOut, Edit2, Check } from 'lucide-react';
import { getAvatarById, getAvailableAvatars } from '@/components/game/avatars';
import { getLevelFromXP } from '@/components/game/gameLogic';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('spy1');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const guestId = localStorage.getItem('guestId');
      
      if (!guestId) {
        window.location.href = createPageUrl('Home');
        return;
      }

      const statsList = await base44.entities.PlayerStats.filter({ 
        player_email: guestId 
      });

      if (statsList.length > 0) {
        setStats(statsList[0]);
        setUser({ email: guestId, full_name: statsList[0].display_name });
        setDisplayName(statsList[0].display_name);
        setSelectedAvatar(statsList[0].avatar);
      } else {
        window.location.href = createPageUrl('Home');
      }
    } catch (error) {
      window.location.href = createPageUrl('Home');
    }
  };

  const saveProfile = async () => {
    if (!stats) return;

    await base44.entities.PlayerStats.update(stats.id, {
      display_name: displayName,
      avatar: selectedAvatar
    });

    setIsEditing(false);
    loadProfile();
  };

  const handleLogout = () => {
    localStorage.removeItem('guestId');
    window.location.href = createPageUrl('Home');
  };

  if (!user || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <AnimatedBackground />
      </div>
    );
  }

  const levelInfo = getLevelFromXP(stats.xp);
  const winRate = stats.games_played > 0 ? ((stats.wins / stats.games_played) * 100).toFixed(1) : 0;
  const avatar = getAvatarById(stats.avatar);
  const availableAvatars = getAvailableAvatars(stats.level);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      
      <div className="relative z-10 min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <Link to={createPageUrl('Home')}>
              <Button variant="ghost" className="text-white hover:bg-white/10">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
            </Link>

            <Button
              onClick={handleLogout}
              variant="ghost"
              className="text-white hover:bg-white/10"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </Button>
          </div>

          {/* Profile Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 p-8 mb-6"
          >
            <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-1">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-5xl">
                    {avatar.emoji}
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-full bg-amber-500 flex items-center gap-1">
                  <Trophy className="w-4 h-4 text-white" />
                  <span className="text-white font-bold">{stats.level}</span>
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex-1 text-center md:text-left">
                {isEditing ? (
                  <Input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="bg-white/10 border-white/20 text-white text-2xl font-bold mb-2"
                  />
                ) : (
                  <h1 className="text-3xl font-bold text-white mb-2">{stats.display_name}</h1>
                )}
                <p className="text-white/60 mb-4">{user.email}</p>
                
                {/* XP Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">Level {levelInfo.level}</span>
                    <span className="text-white/70">{levelInfo.currentXP} / {levelInfo.requiredXP} XP</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${(levelInfo.currentXP / levelInfo.requiredXP) * 100}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                </div>
              </div>

              {/* Edit Button */}
              <div>
                {isEditing ? (
                  <Button onClick={saveProfile} className="bg-green-600 hover:bg-green-500">
                    <Check className="w-5 h-5 mr-2" />
                    Save
                  </Button>
                ) : (
                  <Button onClick={() => setIsEditing(true)} variant="outline" className="border-white/20 text-white">
                    <Edit2 className="w-5 h-5 mr-2" />
                    Edit
                  </Button>
                )}
              </div>
            </div>

            {/* Avatar Selection */}
            {isEditing && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="mb-8"
              >
                <h3 className="text-white font-semibold mb-4">Choose Avatar</h3>
                <div className="grid grid-cols-5 sm:grid-cols-8 gap-3">
                  {availableAvatars.map((av) => (
                    <button
                      key={av.id}
                      onClick={() => setSelectedAvatar(av.id)}
                      className={`p-3 rounded-xl transition-all ${
                        selectedAvatar === av.id
                          ? 'bg-indigo-500/30 ring-2 ring-indigo-500'
                          : 'bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="text-3xl">{av.emoji}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-white/5 text-center">
                <div className="text-3xl font-bold text-white mb-1">{stats.games_played}</div>
                <div className="text-sm text-white/60">Games Played</div>
              </div>
              <div className="p-4 rounded-xl bg-green-500/20 text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">{stats.wins}</div>
                <div className="text-sm text-white/60">Total Wins</div>
              </div>
              <div className="p-4 rounded-xl bg-amber-500/20 text-center">
                <div className="text-3xl font-bold text-amber-400 mb-1">{winRate}%</div>
                <div className="text-sm text-white/60">Win Rate</div>
              </div>
              <div className="p-4 rounded-xl bg-purple-500/20 text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">{stats.best_streak}</div>
                <div className="text-sm text-white/60">Best Streak</div>
              </div>
            </div>
          </motion.div>

          {/* Role Stats */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6"
          >
            <h2 className="text-xl font-semibold text-white mb-6">Role Statistics</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">👤</div>
                  <div>
                    <div className="text-sm text-white/60">Civilian</div>
                    <div className="text-2xl font-bold text-cyan-400">{stats.civilian_wins || 0}</div>
                  </div>
                </div>
                <div className="text-xs text-white/50">wins</div>
              </div>

              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">🎭</div>
                  <div>
                    <div className="text-sm text-white/60">Impostor</div>
                    <div className="text-2xl font-bold text-red-400">{stats.impostor_wins || 0}</div>
                  </div>
                </div>
                <div className="text-xs text-white/50">wins</div>
              </div>

              <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">🃏</div>
                  <div>
                    <div className="text-sm text-white/60">Mr. White</div>
                    <div className="text-2xl font-bold text-purple-400">{stats.mr_white_wins || 0}</div>
                  </div>
                </div>
                <div className="text-xs text-white/50">wins</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}