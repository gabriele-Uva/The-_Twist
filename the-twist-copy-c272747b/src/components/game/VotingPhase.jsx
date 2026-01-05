import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import PlayerCard from './PlayerCard';
import Timer from './Timer';
import { Vote, SkipForward, CheckCircle2, XCircle } from 'lucide-react';

export default function VotingPhase({
  players,
  currentPlayerId,
  votes,
  votingTime,
  onVote,
  onSkip,
  onComplete
}) {
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [hasVoted, setHasVoted] = useState(!!votes[currentPlayerId]);

  const activePlayers = players.filter((p) => !p.is_eliminated);

  const handleVote = (playerId) => {
    if (hasVoted || playerId === currentPlayerId) return;
    setSelectedPlayer(playerId);
  };

  const confirmVote = () => {
    if (!selectedPlayer) return;
    onVote(selectedPlayer);
    setHasVoted(true);
  };

  const skipVote = () => {
    onSkip();
    setHasVoted(true);
  };

  // Calculate votes received
  const voteCounts = {};
  Object.values(votes).forEach((votedFor) => {
    if (votedFor) {
      voteCounts[votedFor] = (voteCounts[votedFor] || 0) + 1;
    }
  });

  const totalVotes = Object.keys(votes).length;
  const totalActivePlayers = activePlayers.length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6">

      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-500/30 mb-4">

          <Vote className="w-5 h-5 text-red-400" />
          <span className="text-red-400 font-semibold">Voting Phase</span>
        </motion.div>
        
        <h2 className="text-2xl font-bold text-white mb-2">
          Who is the Impostor?
        </h2>
        <p className="text-white/60">
          Vote for the player you think is lying
        </p>
      </div>
      
      {/* Timer */}
      <Timer
        duration={votingTime}
        onComplete={onComplete}
        label="Time to vote" />

      
      {/* Vote Progress */}
      <div className="flex items-center justify-center gap-2 text-white/50">
        <span>{totalVotes} / {totalActivePlayers} votes cast</span>
      </div>
      
      {/* Player Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {activePlayers.map((player) =>
        <motion.div
          key={player.id}
          whileHover={!hasVoted ? { y: -4 } : {}}
          className={cn(
            "relative rounded-2xl transition-all",
            selectedPlayer === player.id && "ring-2 ring-red-500",
            player.id === currentPlayerId && "opacity-50 cursor-not-allowed"
          )}>

            <PlayerCard
            player={player}
            isVoting
            hasVoted={!!votes[player.id]}
            votesReceived={voteCounts[player.id] || 0}
            disabled={hasVoted || player.id === currentPlayerId}
            onVote={handleVote} />

            
            {/* Selection Indicator */}
            {selectedPlayer === player.id && !hasVoted &&
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center">

                <CheckCircle2 className="w-4 h-4 text-white" />
              </motion.div>
          }
          </motion.div>
        )}
      </div>
      
      {/* Action Buttons */}
      <AnimatePresence>
        {!hasVoted &&
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="flex gap-4 justify-center">

            <Button
            variant="outline"
            size="lg"
            onClick={skipVote} className="bg-slate-900 text-white/70 px-8 text-sm font-medium rounded-md inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border shadow-sm hover:text-accent-foreground h-10 border-white/20 hover:bg-white/10">


              <SkipForward className="w-5 h-5 mr-2" />
              Skip Vote
            </Button>
            
            <Button
            size="lg"
            onClick={confirmVote}
            disabled={!selectedPlayer}
            className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500">

              <Vote className="w-5 h-5 mr-2" />
              Confirm Vote
            </Button>
          </motion.div>
        }
      </AnimatePresence>
      
      {/* Voted Confirmation */}
      {hasVoted &&
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center p-4 rounded-xl bg-green-500/20 border border-green-500/30">

          <CheckCircle2 className="w-8 h-8 text-green-400 mx-auto mb-2" />
          <p className="text-green-400 font-medium">Your vote has been cast!</p>
          <p className="text-white/50 text-sm">Waiting for other players...</p>
        </motion.div>
      }
    </motion.div>);

}