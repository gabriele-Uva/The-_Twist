import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import PlayerCard from '@/components/game/PlayerCard';
import { ArrowLeft, Copy, Check, Plus, Play, Settings as SettingsIcon, Users, Bot } from 'lucide-react';
import { generateRoomCode, assignRoles } from '@/components/game/gameLogic';
import { questionPacks, getRandomQuestion } from '@/components/game/questionPacks';
import { avatars, getRandomBotName } from '@/components/game/avatars';

export default function Lobby() {
  const [room, setRoom] = useState(null);
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isHost, setIsHost] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const urlParams = new URLSearchParams(window.location.search);
  const roomCode = urlParams.get('code');

  useEffect(() => {
    if (!roomCode) {
      window.location.href = createPageUrl('Home');
      return;
    }

    init();
  }, [roomCode]);

  useEffect(() => {
    // Auto-logout after 5 minutes of inactivity
    let inactivityTimer;

    const resetTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        window.location.href = createPageUrl('Home');
      }, 5 * 60 * 1000); // 5 minutes
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach((event) => {
      document.addEventListener(event, resetTimer);
    });

    resetTimer(); // Start timer

    return () => {
      clearTimeout(inactivityTimer);
      events.forEach((event) => {
        document.removeEventListener(event, resetTimer);
      });
    };
  }, []);

  useEffect(() => {
    if (!room || !user) return;

    // Poll for room updates every 2 seconds
    const interval = setInterval(loadRoom, 2000);
    return () => clearInterval(interval);
  }, [room?.id]);

  const init = async () => {
    try {
      const isAuth = await base44.auth.isAuthenticated();

      if (isAuth) {
        const currentUser = await base44.auth.me();
        setUser(currentUser);

        // Load stats
        const statsList = await base44.entities.PlayerStats.filter({
          player_email: currentUser.email
        });
        setStats(statsList[0]);
      } else {
        // Guest user
        const guestId = localStorage.getItem('guestId') || `guest_${Date.now()}`;
        localStorage.setItem('guestId', guestId);
        setUser({ email: guestId, full_name: 'Guest' });
      }

      // Load room
      await loadRoom();
    } catch (error) {
      console.error('Error initializing:', error);
      setIsLoading(false);
    }
  };

  const loadRoom = async () => {
    try {
      const rooms = await base44.entities.GameRoom.filter({ room_code: roomCode });

      if (rooms.length === 0) {
        alert('Room not found!');
        window.location.href = createPageUrl('Home');
        return;
      }

      const currentRoom = rooms[0];
      setRoom(currentRoom);
      setIsHost(currentRoom.host_id === user?.email);
      setIsLoading(false);

      // Check if game has started
      if (currentRoom.status !== 'waiting') {
        window.location.href = createPageUrl(`Game?code=${roomCode}`);
      }

      // Auto-join if not in players list
      if (user && !currentRoom.players.some((p) => p.id === user.email)) {
        await joinRoom(currentRoom);
      }
    } catch (error) {
      console.error('Failed to load room:', error);
    }
  };

  const joinRoom = async (currentRoom) => {
    const playerData = {
      id: user.email,
      name: stats?.display_name || user.full_name || `Player${Date.now().toString().slice(-4)}`,
      avatar: stats?.avatar || 'spy1',
      is_bot: false,
      is_connected: true,
      is_eliminated: false,
      votes_received: 0
    };

    const updatedPlayers = [...currentRoom.players, playerData];

    await base44.entities.GameRoom.update(currentRoom.id, {
      players: updatedPlayers
    });
  };

  const handleAddBot = async () => {
    if (!isHost || !room) return;

    const botData = {
      id: `bot_${Date.now()}`,
      name: getRandomBotName(),
      avatar: avatars[Math.floor(Math.random() * avatars.length)].id,
      is_bot: true,
      is_connected: true,
      is_eliminated: false,
      votes_received: 0
    };

    const updatedPlayers = [...room.players, botData];

    await base44.entities.GameRoom.update(room.id, {
      players: updatedPlayers
    });
  };

  const handleRemovePlayer = async (playerId) => {
    if (!isHost || !room) return;

    const updatedPlayers = room.players.filter((p) => p.id !== playerId);

    await base44.entities.GameRoom.update(room.id, {
      players: updatedPlayers
    });
  };

  const handleStartGame = async () => {
    if (!isHost || !room || room.players.length < 3) return;

    // Load player stats for role assignment
    const playerEmails = room.players.filter(p => !p.is_bot).map(p => p.id);
    const allStats = await Promise.all(
      playerEmails.map(email => 
        base44.entities.PlayerStats.filter({ player_email: email })
      )
    );
    const playerStats = allStats.flat();

    // Assign roles with weighted selection
    const playersWithRoles = assignRoles(room.players, playerStats).map((p) => ({ ...p, answer: '' }));

    // Get random question
    const question = getRandomQuestion(room.settings.question_pack || 'food', []);

    // Update room
    await base44.entities.GameRoom.update(room.id, {
      status: 'answering',
      players: playersWithRoles,
      game_state: {
        current_question: question,
        current_round: 1,
        phase: 'answering',
        votes: {},
        used_questions: [question],
        messages: []
      }
    });

    window.location.href = createPageUrl(`Game?code=${roomCode}`);
  };

  const updateSettings = async (updates) => {
    if (!isHost || !room) return;

    await base44.entities.GameRoom.update(room.id, {
      settings: { ...room.settings, ...updates }
    });
  };

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <AnimatedBackground />
      </div>);

  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground variant="game" />
      
      <div className="relative z-10 min-h-screen p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <Link to={createPageUrl('Home')}>
              <Button variant="ghost" className="text-white hover:bg-white/10">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Leave
              </Button>
            </Link>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">

              <span className="text-white/70">Room Code:</span>
              <span className="text-2xl font-bold text-white tracking-widest">{roomCode}</span>
              <Button
                size="icon"
                variant="ghost"
                onClick={copyRoomCode}
                className="text-white hover:bg-white/20">

                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </Button>
            </motion.div>

            {isHost &&
            <Button
              variant="ghost"
              onClick={() => setShowSettings(!showSettings)}
              className="text-white hover:bg-white/10">

                <SettingsIcon className="w-5 h-5" />
              </Button>
            }
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Players Section */}
            <div className="lg:col-span-2">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-white/70" />
                    <h2 className="text-xl font-semibold text-white">
                      Players ({room?.players.length} / {room?.settings.max_players})
                    </h2>
                  </div>

                  {isHost && room?.players.length < room?.settings.max_players &&
                  <Button
                    onClick={handleAddBot}
                    size="sm"
                    variant="outline" className="bg-slate-900 text-white px-3 text-xs font-medium rounded-md inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border shadow-sm hover:text-accent-foreground h-8 border-white/20 hover:bg-white/10">


                      <Bot className="w-4 h-4 mr-2" />
                      Add Bot
                    </Button>
                  }
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  <AnimatePresence>
                    {room?.players.map((player) =>
                    <motion.div
                      key={player.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}>

                        <PlayerCard
                        player={player}
                        isHost={player.id === room.host_id} />

                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Empty Slots */}
                  {[...Array(Math.max(0, room?.settings.max_players - room?.players.length))].map((_, i) =>
                  <motion.div
                    key={`empty-${i}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-4 rounded-2xl border-2 border-dashed border-white/20 flex items-center justify-center">

                      <Plus className="w-8 h-8 text-white/30" />
                    </motion.div>
                  )}
                </div>

                {/* Start Game Button */}
                {isHost &&
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="mt-6">

                    <Button
                    onClick={handleStartGame}
                    disabled={room?.players.length < 3}
                    size="lg"
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-lg py-6">

                      <Play className="w-6 h-6 mr-2" />
                      Start Game
                    </Button>
                    {room?.players.length < 3 &&
                  <p className="text-center text-red-400 text-sm mt-2">
                        Need at least 3 players to start
                      </p>
                  }
                  </motion.div>
                }
              </div>
            </div>

            {/* Settings Section */}
            <div>
              <AnimatePresence>
                {(showSettings || isHost) &&
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 20, opacity: 0 }}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">

                    <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                      <SettingsIcon className="w-5 h-5" />
                      Game Settings
                    </h2>

                    <div className="space-y-6">
                      {/* Question Pack */}
                      <div>
                        <Label className="text-white/70 mb-2 block">Question Theme</Label>
                        <div className="grid grid-cols-2 gap-2">
                          {Object.keys(questionPacks).map((packId) => {
                          const pack = questionPacks[packId];
                          const isSelected = room?.settings.question_pack === packId;
                          return (
                            <Button
                              key={packId}
                              variant={isSelected ? 'default' : 'outline'}
                              onClick={() => updateSettings({ question_pack: packId })}
                              className="h-auto py-3 px-2">

                                <span className="text-2xl mr-2">{pack.icon}</span>
                                <span className="text-xs">{pack.name.split(' ')[0]}</span>
                              </Button>);

                        })}
                        </div>
                      </div>

                      {/* Answer Time */}
                      <div>
                        <Label className="text-white/70">Answer Time</Label>
                        <div className="flex gap-2 mt-2">
                          {[30, 45, 60].map((time) =>
                        <Button
                          key={time}
                          variant={room?.settings.answer_time === time ? 'default' : 'outline'}
                          onClick={() => updateSettings({ answer_time: time })}
                          className="flex-1">

                              {time}s
                            </Button>
                        )}
                        </div>
                      </div>

                      {/* Discussion Time */}
                      <div>
                        <Label className="text-white/70">Discussion Time</Label>
                        <div className="flex gap-2 mt-2">
                          {[60, 90, 120].map((time) =>
                        <Button
                          key={time}
                          variant={room?.settings.discussion_time === time ? 'default' : 'outline'}
                          onClick={() => updateSettings({ discussion_time: time })}
                          className="flex-1">

                              {time}s
                            </Button>
                        )}
                        </div>
                      </div>

                      {/* Voting Time */}
                      <div>
                        <Label className="text-white/70">Voting Time</Label>
                        <div className="flex gap-2 mt-2">
                          {[20, 30, 45].map((time) =>
                        <Button
                          key={time}
                          variant={room?.settings.voting_time === time ? 'default' : 'outline'}
                          onClick={() => updateSettings({ voting_time: time })}
                          className="flex-1">

                              {time}s
                            </Button>
                        )}
                        </div>
                      </div>

                      {/* Rounds */}
                      <div>
                        <Label className="text-white/70">Number of Rounds</Label>
                        <div className="flex gap-2 mt-2">
                          {[1, 3, 5].map((rounds) =>
                        <Button
                          key={rounds}
                          variant={room?.settings.rounds === rounds ? 'default' : 'outline'}
                          onClick={() => updateSettings({ rounds })}
                          className="flex-1">

                              {rounds}
                            </Button>
                        )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                }
              </AnimatePresence>

              {/* Info Box */}
              {!isHost &&
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl border border-indigo-500/30 p-6">

                  <h3 className="text-lg font-semibold text-white mb-2">Waiting for Host</h3>
                  <p className="text-white/70 text-sm">
                    The host is setting up the game. Get ready to find the Impostor!
                  </p>
                </motion.div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>);

}