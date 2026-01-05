import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import QuickPlaySettings from '@/components/game/QuickPlaySettings';
import { Sparkles, Users, Trophy, HelpCircle, Zap, LogIn } from 'lucide-react';
import { generateRoomCode, assignRoles } from '@/components/game/gameLogic';
import { getRandomQuestion } from '@/components/game/questionPacks';
import { avatars, getRandomBotName } from '@/components/game/avatars';

export default function Home() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [roomCode, setRoomCode] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showQuickPlaySettings, setShowQuickPlaySettings] = useState(false);
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      // Always use guest mode
      let guestId = localStorage.getItem('guestId');
      
      if (!guestId) {
        guestId = `guest_${Date.now()}`;
        localStorage.setItem('guestId', guestId);
      }

      // Load player stats
      const statsList = await base44.entities.PlayerStats.filter({
        player_email: guestId
      });

      if (statsList.length > 0) {
        setStats(statsList[0]);
        setUser({ email: guestId, full_name: statsList[0].display_name });
      } else {
        // Show username modal for new players
        setShowUsernameModal(true);
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSetUsername = async () => {
    if (!username.trim() || username.length < 2) return;

    const guestId = localStorage.getItem('guestId');
    
    // Create initial stats
    const newStats = await base44.entities.PlayerStats.create({
      player_email: guestId,
      display_name: username.trim(),
      avatar: 'spy1',
      games_played: 0,
      wins: 0,
      xp: 0,
      level: 1
    });
    
    setStats(newStats);
    setUser({ email: guestId, full_name: username.trim() });
    setShowUsernameModal(false);
  };

  const handleQuickPlay = () => {
    setShowQuickPlaySettings(true);
  };

  const handleStartQuickPlay = async (settings) => {
    const code = generateRoomCode();
    let guestId = user?.email;
    if (!guestId) {
      guestId = localStorage.getItem('guestId') || `guest_${Date.now()}`;
      localStorage.setItem('guestId', guestId);
    }

    // Create player
    const playerData = {
      id: guestId,
      name: stats?.display_name || user?.full_name || `Player${Date.now().toString().slice(-4)}`,
      avatar: stats?.avatar || 'spy1',
      is_bot: false,
      is_connected: true,
      is_eliminated: false,
      answer: ''
    };

    // Create 5 bots
    const bots = Array.from({ length: 5 }, (_, i) => ({
      id: `bot_${Date.now()}_${i}`,
      name: getRandomBotName(),
      avatar: avatars[Math.floor(Math.random() * avatars.length)].id,
      is_bot: true,
      is_connected: true,
      is_eliminated: false,
      answer: ''
    }));

    const allPlayers = [playerData, ...bots];
    const playerStats = stats ? [stats] : [];
    const playersWithRoles = assignRoles(allPlayers, playerStats);

    // Get first question
    const question = getRandomQuestion(settings.question_pack, []);

    // Create room and start game immediately
    await base44.entities.GameRoom.create({
      room_code: code,
      host_id: guestId,
      status: 'answering',
      players: playersWithRoles,
      settings: {
        max_players: 6,
        ...settings
      },
      game_state: {
        current_question: question,
        current_round: 1,
        phase: 'answering',
        votes: {},
        used_questions: [question],
        messages: []
      }
    });

    window.location.href = createPageUrl(`Game?code=${code}`);
  };

  const handleCreateRoom = async () => {
    const code = generateRoomCode();
    let guestId = user?.email;
    if (!guestId) {
      guestId = localStorage.getItem('guestId') || `guest_${Date.now()}`;
      localStorage.setItem('guestId', guestId);
    }
    await base44.entities.GameRoom.create({
      room_code: code,
      host_id: guestId,
      status: 'waiting',
      players: [],
      settings: {
        max_players: 8,
        answer_time: 45,
        discussion_time: 90,
        voting_time: 30,
        rounds: 3,
        question_pack: 'food',
        bot_difficulty: 'medium'
      },
      game_state: {
        current_round: 0,
        messages: []
      }
    });

    window.location.href = createPageUrl(`Lobby?code=${code}`);
  };

  const handleJoinRoom = () => {
    if (roomCode.length >= 4) {
      window.location.href = createPageUrl(`Lobby?code=${roomCode.toUpperCase()}`);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <AnimatedBackground />
        <div className="relative z-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>

            <Sparkles className="w-12 h-12 text-indigo-400" />
          </motion.div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="p-6 flex justify-between items-center">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-3">

            <div className="bg-gradient-to-br opacity-0 rounded-full w-10 h-10 from-indigo-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white text-xl font-bold text-center">The Twist
              </h1>
              <p className="text-xs text-white/50">Social Deduction Game</p>
            </div>
          </motion.div>

          <motion.div initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-3">

            {stats && (
              <Link to={createPageUrl('Profile')}>
                <Button variant="ghost" className="text-white hover:bg-white/10">
                  <Trophy className="w-5 h-5 mr-2" />
                  Level {stats.level || 1}
                </Button>
              </Link>
            )}
          </motion.div>
        </div>

        {/* Username Modal */}
        <AnimatePresence>
          {showUsernameModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-white/20 p-8 max-w-md w-full"
              >
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">🕵️</div>
                  <h2 className="text-3xl font-bold text-white mb-2">Welcome to The Twist!</h2>
                  <p className="text-white/60">Choose your username to start playing</p>
                </div>

                <div className="space-y-4">
                  <Input
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSetUsername()}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 text-center text-lg"
                    maxLength={20}
                    autoFocus
                  />
                  <Button
                    onClick={handleSetUsername}
                    disabled={!username.trim() || username.length < 2}
                    size="lg"
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500"
                  >
                    Start Playing
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Play Settings Modal */}
        <AnimatePresence>
          {showQuickPlaySettings &&
          <QuickPlaySettings
            onStart={handleStartQuickPlay}
            onClose={() => setShowQuickPlaySettings(false)} />

          }
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            {/* Title */}
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-8">

              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-6xl mb-4">

                🕵️
              </motion.div>
              <h2 className="text-[#05ff00] mb-2 text-4xl font-bold">THE TWIST

              </h2>
              <p className="text-white/60">One player got a twisted question. Who?

              </p>
            </motion.div>

            {/* Quick Stats */}
            {stats &&
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-3 gap-3 mb-6 p-4 rounded-2xl bg-white/5 border border-white/10">

                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{stats.games_played}</p>
                  <p className="text-xs text-white/50">Games</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-cyan-400">{stats.wins}</p>
                  <p className="text-xs text-white/50">Wins</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-amber-400">{stats.win_streak}</p>
                  <p className="text-xs text-white/50">Streak</p>
                </div>
              </motion.div>
            }

            {/* Main Actions */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-3 mb-6">

              <Button
                onClick={handleQuickPlay}
                size="lg"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-lg py-6">

                <Zap className="w-6 h-6 mr-2" />
                Quick Play
              </Button>

              <Button
                onClick={handleCreateRoom}
                size="lg"
                variant="outline" className="bg-slate-900 text-slate-50 px-8 py-6 text-sm font-medium rounded-md inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border shadow-sm hover:text-accent-foreground h-10 w-full border-white/20 hover:bg-white/10">


                <Users className="w-5 h-5 mr-2" />
                Create Private Room
              </Button>
            </motion.div>

            {/* Join Room */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="p-4 rounded-2xl bg-white/5 border border-white/10">

              <p className="text-sm text-white/70 mb-3 text-center">
                Have a room code?
              </p>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter code"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  onKeyPress={(e) => e.key === 'Enter' && handleJoinRoom()}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/30 text-center text-lg tracking-widest"
                  maxLength={6} />

                <Button
                  onClick={handleJoinRoom}
                  disabled={roomCode.length < 4}
                  className="bg-cyan-600 hover:bg-cyan-500">

                  <LogIn className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>

            {/* Secondary Actions */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-3 mt-6">

              <Link to={createPageUrl('Tutorial')} className="flex-1">
                <Button variant="ghost" className="w-full text-white/70 hover:bg-white/10">
                  <HelpCircle className="w-5 h-5 mr-2" />
                  How to Play
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 text-center text-white/30 text-sm">
          <p className="">v1.2.2.1 • Made with ❤️ </p>
        </div>
      </div>
    </div>);

}