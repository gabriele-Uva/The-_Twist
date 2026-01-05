import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import PlayerCard from '@/components/game/PlayerCard';
import RoleReveal from '@/components/game/RoleReveal';
import QuestionDisplay from '@/components/game/QuestionDisplay';
import AnswerReveal from '@/components/game/AnswerReveal';
import ChatMessage from '@/components/game/ChatMessage';
import Timer from '@/components/game/Timer';
import VotingPhase from '@/components/game/VotingPhase';
import GameResult from '@/components/game/GameResult';
import { Send, Users } from 'lucide-react';
import { calculateVotes, checkWinCondition, calculateXP, getLevelFromXP } from '@/components/game/gameLogic';
import { getRandomQuestion } from '@/components/game/questionPacks';

export default function Game() {
  const [room, setRoom] = useState(null);
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [showRoleReveal, setShowRoleReveal] = useState(true);
  const [message, setMessage] = useState('');
  const [gameResult, setGameResult] = useState(null);
  const messagesEndRef = useRef(null);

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
    if (!room || !user) return;

    const interval = setInterval(loadRoom, 2000);
    return () => clearInterval(interval);
  }, [room?.id]);

  useEffect(() => {
    scrollToBottom();
  }, [room?.game_state?.messages]);

  const init = async () => {
    try {
      const isAuth = await base44.auth.isAuthenticated();
      
      if (isAuth) {
        const currentUser = await base44.auth.me();
        setUser(currentUser);

        const statsList = await base44.entities.PlayerStats.filter({ 
          player_email: currentUser.email 
        });
        setStats(statsList[0]);
      } else {
        const guestId = localStorage.getItem('guestId') || `guest_${Date.now()}`;
        localStorage.setItem('guestId', guestId);
        setUser({ email: guestId, full_name: 'Guest' });
      }

      await loadRoom();
    } catch (error) {
      console.error('Error initializing:', error);
    }
  };

  const loadRoom = async () => {
    try {
      const rooms = await base44.entities.GameRoom.filter({ room_code: roomCode });
      
      if (rooms.length === 0) {
        window.location.href = createPageUrl('Home');
        return;
      }

      const currentRoom = rooms[0];
      setRoom(currentRoom);

      // Check if game finished
      if (currentRoom.status === 'finished' && currentRoom.game_state?.winner) {
        if (!gameResult) {
          const player = currentRoom.players.find(p => p.id === user?.email);
          const isWinner = (
            (currentRoom.game_state.winner === 'civilians' && player?.role === 'civilian') ||
            (currentRoom.game_state.winner === 'impostor' && player?.role === 'impostor')
          );
          
          const xp = calculateXP(isWinner ? 'win' : 'loss', player?.role);
          
          setGameResult({
            winner: currentRoom.game_state.winner,
            reason: currentRoom.game_state.win_reason,
            xpGained: xp
          });

          // Update stats
          if (stats) {
            const newXP = stats.xp + xp;
            const levelInfo = getLevelFromXP(newXP);
            const newWins = isWinner ? stats.wins + 1 : stats.wins;
            const newStreak = isWinner ? stats.win_streak + 1 : 0;
            const gamesSinceImpostor = player?.role === 'impostor' ? 0 : (stats.games_since_impostor || 0) + 1;
            
            await base44.entities.PlayerStats.update(stats.id, {
              games_played: stats.games_played + 1,
              wins: newWins,
              xp: newXP,
              level: levelInfo.level,
              win_streak: newStreak,
              best_streak: Math.max(stats.best_streak, newStreak),
              games_since_impostor: gamesSinceImpostor,
              [`${player?.role}_wins`]: (stats[`${player?.role}_wins`] || 0) + (isWinner ? 1 : 0)
            });
          }
        }
      }
    } catch (error) {
      console.error('Failed to load room:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getCurrentPlayer = () => {
    return room?.players.find(p => p.id === user?.email);
  };

  const handleAnswer = async (answerIndex) => {
    if (!room || !user) return;

    const updatedPlayers = room.players.map(p =>
      p.id === user.email ? { ...p, answer: String(answerIndex) } : p
    );

    await base44.entities.GameRoom.update(room.id, {
      players: updatedPlayers
    });

    // Bots answer after a delay
    setTimeout(async () => {
      const { generateBotAnswerChoice } = await import('@/components/game/gameLogic');
      const botsToAnswer = updatedPlayers.filter(p => p.is_bot && !p.answer);
      
      if (botsToAnswer.length > 0) {
        const playersWithBotAnswers = updatedPlayers.map(p => {
          if (p.is_bot && !p.answer) {
            const botAnswer = generateBotAnswerChoice(
              p.role,
              room.game_state.current_question,
              room.game_state.current_question.choices,
              room.settings.bot_difficulty || 'medium'
            );
            return { ...p, answer: String(botAnswer) };
          }
          return p;
        });

        await base44.entities.GameRoom.update(room.id, {
          players: playersWithBotAnswers
        });

        // Check if everyone answered
        const allAnswered = playersWithBotAnswers.every(p => p.answer);
        if (allAnswered) {
          // Move to reveal phase
          await base44.entities.GameRoom.update(room.id, {
            status: 'reveal',
            game_state: {
              ...room.game_state,
              phase: 'reveal'
            }
          });
        }
      }
    }, 1000 + Math.random() * 2000);
  };

  const handleContinueFromReveal = async () => {
    await base44.entities.GameRoom.update(room.id, {
      status: 'discussion',
      game_state: {
        ...room.game_state,
        phase: 'discussion'
      }
    });
  };

  const sendMessage = async () => {
    if (!message.trim() || !room || !user) return;

    const player = getCurrentPlayer();
    const messageContent = message;
    setMessage('');

    // Fetch fresh room state
    const currentRooms = await base44.entities.GameRoom.filter({ room_code: roomCode });
    if (currentRooms.length === 0) return;
    const currentRoom = currentRooms[0];

    const newMessage = {
      id: `msg_${Date.now()}_${Math.random()}`,
      sender_id: user.email,
      sender_name: player.name,
      content: messageContent,
      type: 'chat',
      timestamp: Date.now()
    };

    await base44.entities.GameRoom.update(currentRoom.id, {
      game_state: {
        ...currentRoom.game_state,
        messages: [...(currentRoom.game_state.messages || []), newMessage]
      }
    });

    // Trigger AI bot responses
    setTimeout(async () => {
      const freshRooms = await base44.entities.GameRoom.filter({ room_code: roomCode });
      if (freshRooms.length === 0) return;
      const freshRoom = freshRooms[0];

      const activeBots = freshRoom.players.filter(p => p.is_bot && !p.is_eliminated);
      if (activeBots.length === 0) return;

      // Pick a random bot to respond
      const respondingBot = activeBots[Math.floor(Math.random() * activeBots.length)];
      
      // Get recent conversation context
      const recentMessages = freshRoom.game_state.messages.slice(-5).map(m => 
        `${m.sender_name}: ${m.content}`
      ).join('\n');

      try {
        const response = await base44.integrations.Core.InvokeLLM({
          prompt: `You are ${respondingBot.name}, playing a social deduction game. Your role is ${respondingBot.role}. 
          
Recent conversation:
${recentMessages}

${player.name} just said: "${messageContent}"

Respond naturally as if you're discussing who might be the impostor. Keep it brief (1-2 sentences). Be slightly suspicious or defensive based on the context. Don't reveal your role directly.`,
        });

        const botResponse = {
          id: `bot_${Date.now()}_${Math.random()}`,
          sender_id: respondingBot.id,
          sender_name: respondingBot.name,
          content: response,
          type: 'chat',
          timestamp: Date.now()
        };

        // Fetch fresh state again before adding bot message
        const finalRooms = await base44.entities.GameRoom.filter({ room_code: roomCode });
        if (finalRooms.length > 0) {
          await base44.entities.GameRoom.update(finalRooms[0].id, {
            game_state: {
              ...finalRooms[0].game_state,
              messages: [...(finalRooms[0].game_state.messages || []), botResponse]
            }
          });
        }
      } catch (error) {
        console.error('Bot response failed:', error);
      }
    }, 2000 + Math.random() * 3000);
  };

  useEffect(() => {
    // Bot messaging during discussion phase
    if (!room || room.game_state.phase !== 'discussion') return;

    const activeBots = room.players.filter(p => p.is_bot && !p.is_eliminated);
    if (activeBots.length === 0) return;

    const sendBotMessage = async (bot) => {
      try {
        // Fetch fresh room state
        const freshRooms = await base44.entities.GameRoom.filter({ room_code: roomCode });
        if (freshRooms.length === 0) return;
        const freshRoom = freshRooms[0];

        const recentMessages = freshRoom.game_state.messages.slice(-8).map(m => 
          `${m.sender_name}: ${m.content}`
        ).join('\n');

        const playerAnswers = freshRoom.players
          .filter(p => !p.is_eliminated)
          .map(p => `${p.name} chose answer ${String.fromCharCode(65 + parseInt(p.answer || 0))}`)
          .join(', ');

        const rolePrompt = bot.role === 'impostor' 
          ? "You are the impostor - you need to deflect suspicion and blend in. Be defensive if accused, but not too obvious. Try to subtly cast doubt on others."
          : "You are a civilian - you need to find the impostor. Be inquisitive, point out suspicious patterns, and question others' choices.";

        const response = await base44.integrations.Core.InvokeLLM({
          prompt: `You are ${bot.name}, playing a social deduction game. ${rolePrompt}

Answers: ${playerAnswers}

Recent conversation:
${recentMessages || 'No messages yet.'}

Generate a brief message (1-2 sentences) that fits your role. Be natural and conversational. Don't reveal your role directly.`,
        });

        const newMessage = {
          id: `bot_${Date.now()}_${Math.random()}`,
          sender_id: bot.id,
          sender_name: bot.name,
          content: response,
          type: 'chat',
          timestamp: Date.now()
        };

        // Fetch fresh state again before adding message
        const finalRooms = await base44.entities.GameRoom.filter({ room_code: roomCode });
        if (finalRooms.length > 0) {
          await base44.entities.GameRoom.update(finalRooms[0].id, {
            game_state: {
              ...finalRooms[0].game_state,
              messages: [...(finalRooms[0].game_state.messages || []), newMessage]
            }
          });
        }
      } catch (error) {
        console.error('Bot message failed:', error);
      }
    };

    const timeouts = activeBots.map((bot, index) => {
      return setTimeout(() => {
        sendBotMessage(bot);
      }, (8000 + Math.random() * 20000) + (index * 4000));
    });

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, [room?.game_state?.phase, room?.game_state?.current_round]);

  useEffect(() => {
    // Bot voting during voting phase
    if (!room || room.game_state.phase !== 'voting') return;

    const activeBots = room.players.filter(p => p.is_bot && !p.is_eliminated);
    if (activeBots.length === 0) return;

    const botsToVote = activeBots.filter(bot => !room.game_state.votes?.[bot.id]);
    if (botsToVote.length === 0) return;

    // Vote for each bot individually with staggered timing
    const timeouts = botsToVote.map((bot, index) => {
      return setTimeout(async () => {
        try {
          // Fetch latest room state
          const currentRooms = await base44.entities.GameRoom.filter({ room_code: roomCode });
          if (currentRooms.length === 0) return;
          const currentRoom = currentRooms[0];
          
          // Check if bot already voted
          if (currentRoom.game_state.votes?.[bot.id]) return;
          
          const votableTargets = currentRoom.players.filter(p => 
            !p.is_eliminated && p.id !== bot.id
          );
          
          if (votableTargets.length === 0) return;

          // Analyze answers to find outliers
          const answerCounts = {};
          currentRoom.players.filter(p => !p.is_eliminated).forEach(p => {
            const ans = p.answer || '0';
            answerCounts[ans] = (answerCounts[ans] || 0) + 1;
          });

          // Find outliers (answers chosen by only 1-2 people)
          const outliers = currentRoom.players.filter(p => {
            const ans = p.answer || '0';
            return !p.is_eliminated && answerCounts[ans] <= 2 && p.id !== bot.id;
          });

          let target;
          
          try {
            const recentMessages = currentRoom.game_state.messages.slice(-10).map(m => 
              `${m.sender_name}: ${m.content}`
            ).join('\n');

            const playerAnswers = currentRoom.players
              .filter(p => !p.is_eliminated)
              .map(p => {
                const ans = p.answer || '0';
                const count = answerCounts[ans];
                return `${p.name} chose ${String.fromCharCode(65 + parseInt(ans))} (${count} people chose this)`;
              })
              .join(', ');

            const votableNames = votableTargets.map(p => p.name).join(', ');
            const outlierNames = outliers.length > 0 ? outliers.map(p => p.name).join(', ') : 'none';

            const roleContext = bot.role === 'impostor'
              ? "You are the impostor. Vote strategically - vote with the majority or for vocal players to blend in."
              : "You are a civilian. Vote for players who chose unique/rare answers (outliers). They are most likely the impostor.";

            const response = await base44.integrations.Core.InvokeLLM({
              prompt: `You are ${bot.name}. ${roleContext}

Answers with counts: ${playerAnswers}
OUTLIERS (unique answer pickers): ${outlierNames}

Recent discussion:
${recentMessages || 'No discussion.'}

Who should you vote for? Choose from: ${votableNames}

Respond with ONLY the name of the player you want to vote for.`,
            });

            // Find target based on AI response
            target = votableTargets.find(p => 
              response.toLowerCase().includes(p.name.toLowerCase())
            );
          } catch (error) {
            console.error('LLM voting failed, using fallback:', error);
          }

          // Fallback: Prioritize outliers for civilians, random for impostor
          if (!target) {
            if (bot.role === 'impostor') {
              // Impostor votes randomly to blend in
              target = votableTargets[Math.floor(Math.random() * votableTargets.length)];
            } else if (outliers.length > 0) {
              // Civilians vote for outliers
              target = outliers[Math.floor(Math.random() * outliers.length)];
            } else {
              target = votableTargets[Math.floor(Math.random() * votableTargets.length)];
            }
          }
          
          // Fetch fresh state again before voting
          const freshRooms = await base44.entities.GameRoom.filter({ room_code: roomCode });
          if (freshRooms.length === 0) return;
          const freshRoom = freshRooms[0];

          // Double-check bot hasn't voted yet
          if (freshRoom.game_state.votes?.[bot.id]) return;

          const newVotes = {
            ...(freshRoom.game_state.votes || {}),
            [bot.id]: target.id
          };

          await base44.entities.GameRoom.update(freshRoom.id, {
            game_state: {
              ...freshRoom.game_state,
              votes: newVotes
            }
          });

          // Check if all voted
          const activePlayers = freshRoom.players.filter(p => !p.is_eliminated);
          if (Object.keys(newVotes).length >= activePlayers.length) {
            setTimeout(() => processVoting(), 1000);
          }
        } catch (error) {
          console.error('Bot voting error:', error);
          // Last resort fallback - make bot vote randomly
          try {
            const fallbackRooms = await base44.entities.GameRoom.filter({ room_code: roomCode });
            if (fallbackRooms.length > 0) {
              const fallbackRoom = fallbackRooms[0];
              if (!fallbackRoom.game_state.votes?.[bot.id]) {
                const targets = fallbackRoom.players.filter(p => !p.is_eliminated && p.id !== bot.id);
                if (targets.length > 0) {
                  const randomTarget = targets[Math.floor(Math.random() * targets.length)];
                  await base44.entities.GameRoom.update(fallbackRoom.id, {
                    game_state: {
                      ...fallbackRoom.game_state,
                      votes: {
                        ...(fallbackRoom.game_state.votes || {}),
                        [bot.id]: randomTarget.id
                      }
                    }
                  });
                }
              }
            }
          } catch (fallbackError) {
            console.error('Fallback voting also failed:', fallbackError);
          }
        }
      }, 2000 + (index * 2500));
    });

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, [room?.game_state?.phase, room?.id]);

  const handleVote = async (votedForId) => {
    if (!room || !user) return;

    const newVotes = {
      ...room.game_state.votes,
      [user.email]: votedForId
    };

    await base44.entities.GameRoom.update(room.id, {
      game_state: {
        ...room.game_state,
        votes: newVotes
      }
    });

    // Check if all voted
    const activePlayers = room.players.filter(p => !p.is_eliminated);
    if (Object.keys(newVotes).length >= activePlayers.length) {
      await processVoting();
    }
  };

  const processVoting = async () => {
    const { eliminated, voteCounts } = calculateVotes(
      room.game_state.votes, 
      room.players
    );

    const updatedPlayers = room.players.map(p => 
      p.id === eliminated ? { ...p, is_eliminated: true } : p
    );

    // Check win condition
    const winCondition = checkWinCondition(updatedPlayers, eliminated);
    
    if (winCondition.winner) {
      await base44.entities.GameRoom.update(room.id, {
        status: 'finished',
        players: updatedPlayers,
        game_state: {
          ...room.game_state,
          winner: winCondition.winner,
          win_reason: winCondition.reason
        }
      });
    } else {
      // Check if we reached max rounds
      const maxRounds = room.settings.rounds || 3;
      if (room.game_state.current_round >= maxRounds) {
        // Impostor wins by surviving
        await base44.entities.GameRoom.update(room.id, {
          status: 'finished',
          players: updatedPlayers,
          game_state: {
            ...room.game_state,
            winner: 'impostor',
            win_reason: 'Impostor survived all rounds!'
          }
        });
      } else {
        // Start next round
          const usedQuestions = room.game_state.used_questions || [];
          const newQuestion = getRandomQuestion(room.settings.question_pack, usedQuestions);
          const resetPlayers = updatedPlayers.map(p => ({ ...p, answer: '' }));
        
        await base44.entities.GameRoom.update(room.id, {
          status: 'answering',
          players: resetPlayers,
          game_state: {
            current_question: newQuestion,
            current_round: room.game_state.current_round + 1,
            phase: 'answering',
            votes: {},
            used_questions: [...usedQuestions, newQuestion],
            messages: [
              ...(room.game_state.messages || []),
              {
                id: Date.now().toString(),
                type: 'system',
                content: `🎯 Round ${room.game_state.current_round + 1} starting!`,
                timestamp: Date.now()
              }
            ]
          }
        });
      }
    }
  };

  const handlePlayAgain = () => {
    window.location.href = createPageUrl(`Lobby?code=${roomCode}`);
  };

  const handleLeave = () => {
    window.location.href = createPageUrl('Home');
  };

  if (!room || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <AnimatedBackground />
      </div>
    );
  }

  const currentPlayer = getCurrentPlayer();
  const activePlayers = room.players.filter(p => !p.is_eliminated);

  // Show role reveal
  if (showRoleReveal && currentPlayer && room.game_state.current_round === 1) {
    return (
      <RoleReveal
        role={currentPlayer.role}
        onReady={() => setShowRoleReveal(false)}
      />
    );
  }

  // Show game result
  if (gameResult) {
    return (
      <GameResult
        winner={gameResult.winner}
        reason={gameResult.reason}
        players={room.players}
        secretWord={room.game_state.current_question?.civilian}
        currentPlayerId={user.email}
        xpGained={gameResult.xpGained}
        onPlayAgain={handlePlayAgain}
        onLeave={handleLeave}
      />
    );
  }

  // Answering Phase
  if (room.status === 'answering' && currentPlayer && !currentPlayer.is_eliminated) {
    const playersAnswered = room.players.filter(p => p.answer && p.answer !== '').length;
    
    return (
      <div className="min-h-screen relative overflow-hidden">
        <AnimatedBackground variant="game" />
        
        <div className="relative z-10 min-h-screen p-6 flex items-center justify-center">
          <QuestionDisplay
            question={room.game_state.current_question}
            role={currentPlayer.role}
            onAnswer={handleAnswer}
            hasAnswered={currentPlayer.answer && currentPlayer.answer !== ''}
            answerTime={room.settings.answer_time || 45}
            playersAnswered={playersAnswered}
            totalPlayers={room.players.length}
          />
        </div>
      </div>
    );
  }

  // Reveal Phase
  if (room.status === 'reveal') {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <AnimatedBackground variant="game" />
        
        <div className="relative z-10 min-h-screen p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                <span className="text-white font-semibold">Round {room.game_state.current_round}</span>
              </div>
              <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                <span className="text-white/70 text-sm">{activePlayers.length} players left</span>
              </div>
            </div>

            <AnswerReveal
              players={room.players}
              question={room.game_state.current_question}
              onContinue={handleContinueFromReveal}
            />

            <div className="flex justify-center mt-6">
              <Button
                onClick={handleContinueFromReveal}
                size="lg"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500"
              >
                Continue to Discussion
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Discussion & Voting Phase
  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground variant="game" />
      
      <div className="relative z-10 min-h-screen p-4 md:p-6">
        <div className="max-w-7xl mx-auto h-screen flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <span className="text-white font-semibold">Round {room.game_state.current_round}</span>
            </div>

            <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center gap-2">
              <Users className="w-4 h-4 text-white/70" />
              <span className="text-white/70 text-sm">{activePlayers.length} players left</span>
            </div>
          </div>

          <div className="flex-1 grid lg:grid-cols-3 gap-4 min-h-0">
            {/* Players Section */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-4 overflow-y-auto">
              <h3 className="text-lg font-semibold text-white mb-4">Players</h3>
              <div className="space-y-3">
                {room.players.map((player) => (
                  <PlayerCard
                    key={player.id}
                    player={player}
                    isEliminated={player.is_eliminated}
                  />
                ))}
              </div>
            </div>

            {/* Main Game Area */}
            <div className="lg:col-span-2 flex flex-col min-h-0">
              {room.game_state.phase === 'voting' ? (
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 overflow-y-auto">
                  <VotingPhase
                    players={room.players}
                    currentPlayerId={user.email}
                    votes={room.game_state.votes}
                    votingTime={room.settings.voting_time || 30}
                    onVote={handleVote}
                    onSkip={() => handleVote(null)}
                    onComplete={processVoting}
                  />
                </div>
              ) : (
                <>
                  {/* Chat Messages */}
                  <div className="flex-1 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-4 overflow-y-auto mb-4">
                    <div className="space-y-4">
                      {room.game_state.messages?.map((msg) => (
                        <ChatMessage
                          key={msg.id}
                          message={msg}
                          isOwn={msg.sender_id === user.email}
                        />
                      ))}
                      <div ref={messagesEndRef} />
                    </div>
                  </div>

                  {/* Discussion Timer */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-4 mb-4">
                    <Timer
                      duration={room.settings.discussion_time || 90}
                      onComplete={async () => {
                        await base44.entities.GameRoom.update(room.id, {
                          game_state: {
                            ...room.game_state,
                            phase: 'voting'
                          }
                        });
                      }}
                      label="Discussion Time"
                    />
                  </div>

                  {/* Message Input */}
                  {!currentPlayer?.is_eliminated && (
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-4">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Discuss who seems suspicious..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/30"
                        />
                        <Button onClick={sendMessage} className="bg-indigo-600 hover:bg-indigo-500">
                          <Send className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}