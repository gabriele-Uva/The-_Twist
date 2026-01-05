// Game logic utilities

export const generateRoomCode = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

export const assignRoles = (players, playerStats = []) => {
  // Create weighted list based on games since last impostor
  const weightedPlayers = players.map(player => {
    const stats = playerStats.find(s => s.player_email === player.id);
    const weight = stats ? (stats.games_since_impostor || 0) + 1 : 1;
    return { player, weight };
  });
  
  // Calculate total weight
  const totalWeight = weightedPlayers.reduce((sum, p) => sum + p.weight, 0);
  
  // Select impostor using weighted random
  let random = Math.random() * totalWeight;
  let impostor = weightedPlayers[0].player;
  
  for (const wp of weightedPlayers) {
    random -= wp.weight;
    if (random <= 0) {
      impostor = wp.player;
      break;
    }
  }
  
  // Assign roles
  return players.map(player => {
    if (player.id === impostor.id) {
      return { ...player, role: 'impostor', answer: null };
    } else {
      return { ...player, role: 'civilian', answer: null };
    }
  });
};

export const getRoleInfo = (role) => {
  const roles = {
    civilian: {
      name: 'Civilian',
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-500/20',
      textColor: 'text-cyan-400',
      icon: '👤',
      description: 'You get the MAIN question. Find who got a different one!',
      objective: 'Vote out the Impostor to win'
    },
    impostor: {
      name: 'Impostor',
      color: 'from-red-500 to-pink-600',
      bgColor: 'bg-red-500/20',
      textColor: 'text-red-400',
      icon: '🎭',
      description: 'You got a DIFFERENT question. Blend in with your answer!',
      objective: 'Survive without being voted out'
    }
  };
  return roles[role] || roles.civilian;
};

export const calculateVotes = (votes, players) => {
  const voteCounts = {};
  
  // Count votes
  Object.values(votes).forEach(votedFor => {
    if (votedFor) {
      voteCounts[votedFor] = (voteCounts[votedFor] || 0) + 1;
    }
  });
  
  // Find player with most votes
  let maxVotes = 0;
  let eliminated = null;
  let isTie = false;
  
  Object.entries(voteCounts).forEach(([playerId, count]) => {
    if (count > maxVotes) {
      maxVotes = count;
      eliminated = playerId;
      isTie = false;
    } else if (count === maxVotes) {
      isTie = true;
    }
  });
  
  return {
    voteCounts,
    eliminated: isTie ? null : eliminated,
    isTie,
    maxVotes
  };
};

export const checkWinCondition = (players, eliminatedId) => {
  const impostor = players.find(p => p.role === 'impostor');
  
  // Check if impostor was eliminated
  if (eliminatedId === impostor?.id) {
    return { winner: 'civilians', reason: 'Impostor was caught!' };
  }
  
  // Check if too many civilians eliminated
  const activePlayers = players.filter(p => !p.is_eliminated && p.id !== eliminatedId);
  const remainingCivilians = activePlayers.filter(p => p.role === 'civilian').length;
  
  if (remainingCivilians <= 2 && !impostor?.is_eliminated) {
    return { winner: 'impostor', reason: 'Too many civilians eliminated!' };
  }
  
  // Game continues
  return { winner: null, reason: null };
};

export const generateBotAnswerChoice = (role, question, choices, difficulty = 'medium') => {
  // Bots intelligently choose answers based on their role
  
  if (difficulty === 'easy') {
    // Easy bots pick randomly
    return Math.floor(Math.random() * choices.length);
  }
  
  if (role === 'impostor') {
    // Impostor tries to blend in
    if (difficulty === 'hard') {
      // Hard impostor picks the most popular civilian choice
      // Picks A or B (typically popular choices) 70% of time
      return Math.random() < 0.7 ? Math.floor(Math.random() * 2) : Math.floor(Math.random() * choices.length);
    } else {
      // Medium impostor has some risk - picks less obvious
      const weights = [0.3, 0.3, 0.25, 0.15]; // Slightly spread out
      const rand = Math.random();
      let cumulative = 0;
      for (let i = 0; i < weights.length; i++) {
        cumulative += weights[i];
        if (rand < cumulative) return i;
      }
      return 0;
    }
  } else {
    // Civilian picks naturally (prefers A/B which are typically "good" answers)
    if (difficulty === 'hard') {
      // Hard civilians pick very naturally
      const weights = [0.4, 0.35, 0.15, 0.1]; // Heavily weighted to A/B
      const rand = Math.random();
      let cumulative = 0;
      for (let i = 0; i < weights.length; i++) {
        cumulative += weights[i];
        if (rand < cumulative) return i;
      }
      return 0;
    } else {
      // Medium civilians pick somewhat naturally
      const weights = [0.35, 0.3, 0.2, 0.15];
      const rand = Math.random();
      let cumulative = 0;
      for (let i = 0; i < weights.length; i++) {
        cumulative += weights[i];
        if (rand < cumulative) return i;
      }
      return 0;
    }
  }
};

export const calculateXP = (result, role) => {
  let xp = 10; // Base XP for playing
  
  if (result === 'win') {
    xp += 50;
    if (role === 'impostor') xp += 20; // Bonus for winning as impostor
    if (role === 'mr_white') xp += 30; // Bonus for winning as Mr. White
  }
  
  return xp;
};

export const getLevelFromXP = (xp) => {
  // XP required per level: 100, 200, 300, etc.
  let level = 1;
  let requiredXP = 100;
  let totalRequired = 0;
  
  while (xp >= totalRequired + requiredXP) {
    totalRequired += requiredXP;
    level++;
    requiredXP = level * 100;
  }
  
  return {
    level,
    currentXP: xp - totalRequired,
    requiredXP,
    totalXP: xp
  };
};