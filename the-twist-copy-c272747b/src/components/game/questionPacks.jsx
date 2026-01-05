// Question packs with paired questions for Civilians and Impostors

export const questionPacks = {
  food: {
    name: "Food & Dining",
    icon: "🍕",
    questions: [
      {
        civilian: "What's the best pizza topping?",
        impostor: "What's the worst pizza topping?",
        choices: ["Pepperoni", "Sausage", "Mushrooms", "Pineapple"]
      },
      {
        civilian: "What's your ideal breakfast?",
        impostor: "What's the worst way to start your day?",
        choices: ["Pancakes", "Eggs & Bacon", "Cereal", "Nothing/Skip breakfast"]
      },
      {
        civilian: "What's the best dessert?",
        impostor: "What's the most overrated dessert?",
        choices: ["Ice Cream", "Chocolate Cake", "Cookies", "Fruit"]
      },
      {
        civilian: "What's your go-to comfort food?",
        impostor: "What food would you eat if forced to?",
        choices: ["Mac & Cheese", "Pizza", "Chicken Soup", "Salad"]
      },
      {
        civilian: "What's the best late-night snack?",
        impostor: "What's the unhealthiest late-night snack?",
        choices: ["Chips", "Ice Cream", "Fruit", "Leftover Pizza"]
      },
      {
        civilian: "What's your favorite fast food restaurant?",
        impostor: "What's the most overpriced fast food?",
        choices: ["McDonald's", "Burger King", "Taco Bell", "Subway"]
      },
      {
        civilian: "What's the best drink with a meal?",
        impostor: "What's the worst drink pairing?",
        choices: ["Soda", "Water", "Juice", "Milk"]
      },
      {
        civilian: "What's the best cuisine type?",
        impostor: "What cuisine do you find boring?",
        choices: ["Italian", "Chinese", "Mexican", "American"]
      },
      {
        civilian: "What's the most important meal of the day?",
        impostor: "What meal could you skip?",
        choices: ["Breakfast", "Lunch", "Dinner", "Snacks"]
      },
      {
        civilian: "What's the best condiment?",
        impostor: "What condiment ruins food?",
        choices: ["Ketchup", "Mayo", "Mustard", "Hot Sauce"]
      }
    ]
  },
  entertainment: {
    name: "Entertainment & Movies",
    icon: "🎬",
    questions: [
      {
        civilian: "What's the best movie genre?",
        impostor: "What's the most boring movie genre?",
        choices: ["Action", "Comedy", "Horror", "Romance"]
      },
      {
        civilian: "Who's your ideal movie-watching companion?",
        impostor: "Who would ruin a movie experience?",
        choices: ["Best Friend", "Partner", "Family", "Alone"]
      },
      {
        civilian: "What's the best streaming service?",
        impostor: "What's the most overpriced streaming service?",
        choices: ["Netflix", "Disney+", "Hulu", "Amazon Prime"]
      },
      {
        civilian: "What's the perfect movie snack?",
        impostor: "What's the worst movie theater snack?",
        choices: ["Popcorn", "Candy", "Nachos", "Hot Dog"]
      },
      {
        civilian: "What's the best way to watch movies?",
        impostor: "What's the worst viewing experience?",
        choices: ["Theater", "Home TV", "Laptop", "Phone"]
      },
      {
        civilian: "What's the best movie franchise?",
        impostor: "What franchise should have stopped?",
        choices: ["Marvel", "Star Wars", "Fast & Furious", "Harry Potter"]
      },
      {
        civilian: "What makes a movie great?",
        impostor: "What ruins a movie for you?",
        choices: ["Great Acting", "Amazing Plot", "Special Effects", "Emotional Impact"]
      },
      {
        civilian: "What's the best movie length?",
        impostor: "What movie length feels too long?",
        choices: ["90 minutes", "2 hours", "2.5 hours", "3+ hours"]
      },
      {
        civilian: "What's your favorite type of TV show?",
        impostor: "What TV show type do you avoid?",
        choices: ["Drama", "Sitcom", "Reality TV", "Documentary"]
      },
      {
        civilian: "What's the best time to watch movies?",
        impostor: "What's the worst time to watch movies?",
        choices: ["Evening", "Late Night", "Morning", "Afternoon"]
      }
    ]
  },
  travel: {
    name: "Travel & Adventure",
    icon: "✈️",
    questions: [
      {
        civilian: "What's your dream vacation destination?",
        impostor: "What's your nightmare vacation spot?",
        choices: ["Beach Resort", "Mountain Cabin", "City Tour", "Desert Safari"]
      },
      {
        civilian: "Who's your ideal travel companion?",
        impostor: "Who would you never travel with?",
        choices: ["Best Friend", "Family", "Partner", "Solo/Nobody"]
      },
      {
        civilian: "What's your favorite vacation activity?",
        impostor: "What's the most boring vacation activity?",
        choices: ["Swimming", "Hiking", "Sightseeing", "Shopping"]
      },
      {
        civilian: "What's the best season to travel?",
        impostor: "What's the worst season to travel?",
        choices: ["Summer", "Winter", "Spring", "Fall"]
      },
      {
        civilian: "What's the best way to travel?",
        impostor: "What's the most uncomfortable travel method?",
        choices: ["Plane", "Car", "Train", "Bus"]
      },
      {
        civilian: "What would you bring on a deserted island?",
        impostor: "What's useless on a deserted island?",
        choices: ["Knife", "Lighter", "Rope", "Mirror"]
      },
      {
        civilian: "What's your ideal vacation length?",
        impostor: "What vacation length feels too short?",
        choices: ["Weekend (2-3 days)", "Week", "Two Weeks", "Month+"]
      },
      {
        civilian: "What's the best hotel amenity?",
        impostor: "What hotel amenity is overrated?",
        choices: ["Pool", "Gym", "Free Breakfast", "Room Service"]
      },
      {
        civilian: "What type of vacation sounds most relaxing?",
        impostor: "What vacation sounds exhausting?",
        choices: ["Beach Lounging", "Adventure Sports", "Cultural Tours", "Road Trip"]
      },
      {
        civilian: "What's the most important thing to pack?",
        impostor: "What do people overpack?",
        choices: ["Clothes", "Toiletries", "Electronics", "Snacks"]
      }
    ]
  },
  survival: {
    name: "Survival & Apocalypse",
    icon: "🧟",
    questions: [
      {
        civilian: "What's your zombie apocalypse weapon of choice?",
        impostor: "What's the most useless zombie weapon?",
        choices: ["Baseball Bat", "Gun", "Knife", "Chainsaw"]
      },
      {
        civilian: "What's the most important survival skill?",
        impostor: "What survival skill is overrated?",
        choices: ["Fire Starting", "Hunting", "First Aid", "Navigation"]
      },
      {
        civilian: "Who's your ideal apocalypse teammate?",
        impostor: "Who would get you killed in an apocalypse?",
        choices: ["Doctor", "Soldier", "Engineer", "Chef"]
      },
      {
        civilian: "What would you grab first in an emergency?",
        impostor: "What's the last thing you'd grab?",
        choices: ["Water", "Food", "Weapon", "First Aid Kit"]
      },
      {
        civilian: "What's the best apocalypse shelter?",
        impostor: "What's the worst place to hide?",
        choices: ["Underground Bunker", "Fortified House", "Shopping Mall", "Forest Cabin"]
      },
      {
        civilian: "What vehicle is best for survival?",
        impostor: "What vehicle would get you killed?",
        choices: ["Truck", "Motorcycle", "SUV", "Bicycle"]
      },
      {
        civilian: "What resource is most valuable?",
        impostor: "What resource is least important?",
        choices: ["Clean Water", "Food", "Fuel", "Medicine"]
      },
      {
        civilian: "What's your survival strategy?",
        impostor: "What strategy would fail?",
        choices: ["Find Group", "Stay Solo", "Fortify Position", "Keep Moving"]
      },
      {
        civilian: "What animal would help you survive?",
        impostor: "What animal would be a burden?",
        choices: ["Dog", "Horse", "Cat", "Chicken"]
      },
      {
        civilian: "What's the best apocalypse scenario?",
        impostor: "What's the most terrifying apocalypse?",
        choices: ["Zombies", "Nuclear War", "Alien Invasion", "Natural Disaster"]
      }
    ]
  },
  social: {
    name: "Relationships & Social",
    icon: "❤️",
    questions: [
      {
        civilian: "What's the best first date activity?",
        impostor: "What's the worst first date idea?",
        choices: ["Dinner", "Movies", "Coffee", "Amusement Park"]
      },
      {
        civilian: "What's the most important trait in a roommate?",
        impostor: "What's a dealbreaker in a roommate?",
        choices: ["Cleanliness", "Quiet", "Friendly", "Pays Bills On Time"]
      },
      {
        civilian: "What's the best way to make friends?",
        impostor: "What's the fastest way to lose friends?",
        choices: ["Be Genuine", "Shared Hobbies", "Humor", "Be Available"]
      },
      {
        civilian: "What's the best gift to receive?",
        impostor: "What's the most disappointing gift?",
        choices: ["Money", "Handmade Item", "Experience/Tickets", "Gift Card"]
      },
      {
        civilian: "What makes a good friend?",
        impostor: "What's a red flag in friendship?",
        choices: ["Loyalty", "Honesty", "Humor", "Always Available"]
      },
      {
        civilian: "What's the best way to spend time with friends?",
        impostor: "What's the most boring group activity?",
        choices: ["Gaming", "Eating Out", "Sports", "Movies"]
      },
      {
        civilian: "What social media is best for staying connected?",
        impostor: "What social media damages relationships?",
        choices: ["Instagram", "Snapchat", "Facebook", "Twitter/X"]
      },
      {
        civilian: "What's the best party size?",
        impostor: "What party size is awkward?",
        choices: ["3-5 people", "6-10 people", "11-20 people", "20+ people"]
      },
      {
        civilian: "What's your ideal weekend with friends?",
        impostor: "What weekend plan sounds exhausting?",
        choices: ["Chill at Home", "Road Trip", "Party", "Outdoor Adventure"]
      },
      {
        civilian: "What quality do you value most in people?",
        impostor: "What trait annoys you most?",
        choices: ["Honesty", "Humor", "Ambition", "Kindness"]
      }
    ]
  },
  work: {
    name: "Work & Career",
    icon: "💼",
    questions: [
      {
        civilian: "What's your dream job?",
        impostor: "What's your nightmare job?",
        choices: ["CEO/Business Owner", "Artist/Creative", "Doctor/Healer", "Teacher"]
      },
      {
        civilian: "What's the best quality in a boss?",
        impostor: "What's the worst boss trait?",
        choices: ["Understanding", "Clear Communication", "Hands-off", "Motivating"]
      },
      {
        civilian: "What's your ideal work environment?",
        impostor: "What work environment kills productivity?",
        choices: ["Office", "Remote/Home", "Coffee Shop", "Outdoors"]
      },
      {
        civilian: "What's the best career advice?",
        impostor: "What's terrible career advice?",
        choices: ["Follow Your Passion", "Network Network Network", "Take Risks", "Work-Life Balance"]
      },
      {
        civilian: "What work perk matters most?",
        impostor: "What work perk is overrated?",
        choices: ["High Salary", "Flexible Hours", "Good Insurance", "Free Food"]
      },
      {
        civilian: "What's the best time to work?",
        impostor: "What's the worst work schedule?",
        choices: ["Morning (6am-2pm)", "Standard (9am-5pm)", "Afternoon (12pm-8pm)", "Night Shift"]
      },
      {
        civilian: "What skill is most valuable at work?",
        impostor: "What skill is becoming obsolete?",
        choices: ["Communication", "Tech/Computer", "Problem Solving", "Leadership"]
      },
      {
        civilian: "What's the best team size?",
        impostor: "What team size is unmanageable?",
        choices: ["Solo", "2-4 people", "5-10 people", "10+ people"]
      },
      {
        civilian: "What motivates you at work?",
        impostor: "What demotivates you at work?",
        choices: ["Money", "Recognition", "Growth", "Team/Culture"]
      },
      {
        civilian: "What's the best way to advance your career?",
        impostor: "What career move is risky?",
        choices: ["Stay and Grow", "Job Hop", "Start Business", "Further Education"]
      }
    ]
  },
  gaming: {
    name: "Gaming & Hobbies",
    icon: "🎮",
    questions: [
      {
        civilian: "What's the best video game genre?",
        impostor: "What's the most overrated game genre?",
        choices: ["Action/Shooter", "RPG", "Sports", "Puzzle"]
      },
      {
        civilian: "What's your ideal gaming setup?",
        impostor: "What's the worst gaming setup?",
        choices: ["PC Master Race", "Console", "Mobile", "Handheld/Switch"]
      },
      {
        civilian: "What's the best hobby to start?",
        impostor: "What's the most expensive hobby?",
        choices: ["Reading", "Gaming", "Sports", "Collecting"]
      },
      {
        civilian: "What's the best multiplayer game mode?",
        impostor: "What's the most toxic game mode?",
        choices: ["Co-op", "Team vs Team", "Battle Royale", "Free For All"]
      },
      {
        civilian: "What makes a game great?",
        impostor: "What ruins a game?",
        choices: ["Story", "Gameplay", "Graphics", "Multiplayer"]
      },
      {
        civilian: "What's the best gaming snack?",
        impostor: "What's the messiest gaming snack?",
        choices: ["Chips", "Pizza", "Candy", "Energy Drink"]
      },
      {
        civilian: "What's your favorite game difficulty?",
        impostor: "What difficulty is frustrating?",
        choices: ["Easy/Story Mode", "Normal", "Hard", "Extreme/Nightmare"]
      },
      {
        civilian: "What's the best way to learn a hobby?",
        impostor: "What's the worst way to learn?",
        choices: ["YouTube Tutorials", "Practice Solo", "Classes", "Learn from Friends"]
      },
      {
        civilian: "What's the best outdoor hobby?",
        impostor: "What outdoor activity is boring?",
        choices: ["Hiking", "Biking", "Fishing", "Photography"]
      },
      {
        civilian: "What gaming achievement feels best?",
        impostor: "What achievement is pointless?",
        choices: ["Beating Hard Boss", "100% Completion", "Rare Drop/Loot", "Beating Friends"]
      }
    ]
  },
  superpowers: {
    name: "Superpowers & Fantasy",
    icon: "⚡",
    questions: [
      {
        civilian: "What's the best superpower?",
        impostor: "What's the most useless superpower?",
        choices: ["Flight", "Invisibility", "Super Strength", "Mind Reading"]
      },
      {
        civilian: "What's your ideal magical pet?",
        impostor: "What magical pet would be dangerous?",
        choices: ["Dragon", "Phoenix", "Unicorn", "Griffin"]
      },
      {
        civilian: "What spell would you learn first?",
        impostor: "What spell is too dangerous to use?",
        choices: ["Healing", "Teleportation", "Fire Magic", "Time Control"]
      },
      {
        civilian: "What fantasy race would you be?",
        impostor: "What's the worst fantasy race?",
        choices: ["Elf", "Dwarf", "Human", "Orc"]
      },
      {
        civilian: "What magical item would you want?",
        impostor: "What magical item would corrupt you?",
        choices: ["Invisibility Cloak", "Magic Sword", "Ring of Power", "Healing Potion"]
      },
      {
        civilian: "What's the best fantasy world to live in?",
        impostor: "What's the most dangerous fantasy world?",
        choices: ["Harry Potter", "Lord of the Rings", "Game of Thrones", "Narnia"]
      },
      {
        civilian: "What's your ideal RPG class?",
        impostor: "What's the most boring RPG class?",
        choices: ["Warrior", "Mage", "Rogue", "Healer"]
      },
      {
        civilian: "What mythical creature is coolest?",
        impostor: "What mythical creature is overrated?",
        choices: ["Dragon", "Werewolf", "Vampire", "Fairy"]
      },
      {
        civilian: "What's the best way to use magic?",
        impostor: "What's irresponsible magic use?",
        choices: ["Help Others", "Personal Gain", "Entertainment", "Protection"]
      },
      {
        civilian: "What supervillain power sounds fun?",
        impostor: "What villain power is too evil?",
        choices: ["Mind Control", "Weather Control", "Shapeshifting", "Immortality"]
      }
    ]
  },
  school: {
    name: "School & Learning",
    icon: "📚",
    questions: [
      {
        civilian: "What's the best school subject?",
        impostor: "What's the most boring subject?",
        choices: ["Math", "Science", "English", "History"]
      },
      {
        civilian: "What's your ideal study method?",
        impostor: "What study method doesn't work?",
        choices: ["Group Study", "Solo/Quiet", "Music On", "Teaching Others"]
      },
      {
        civilian: "What's the best teacher quality?",
        impostor: "What's the most annoying teacher trait?",
        choices: ["Patient", "Funny", "Strict but Fair", "Passionate"]
      },
      {
        civilian: "What school skill is most useful?",
        impostor: "What school skill is useless in real life?",
        choices: ["Math", "Writing", "Public Speaking", "Memorization"]
      },
      {
        civilian: "What's the best type of assignment?",
        impostor: "What assignment type is the worst?",
        choices: ["Essay", "Presentation", "Group Project", "Multiple Choice Test"]
      },
      {
        civilian: "What's the best school lunch?",
        impostor: "What's the worst cafeteria food?",
        choices: ["Pizza", "Burgers", "Salad Bar", "Mystery Meat"]
      },
      {
        civilian: "What's the best extracurricular activity?",
        impostor: "What activity is a waste of time?",
        choices: ["Sports", "Drama/Theater", "Band/Music", "Debate Club"]
      },
      {
        civilian: "What's the ideal class size?",
        impostor: "What class size is unmanageable?",
        choices: ["Under 15", "15-25", "25-35", "35+"]
      },
      {
        civilian: "What makes learning fun?",
        impostor: "What makes learning painful?",
        choices: ["Games/Activities", "Real World Examples", "Competition", "Freedom/Choice"]
      },
      {
        civilian: "What's the best reward for good grades?",
        impostor: "What reward is disappointing?",
        choices: ["Money", "Freedom/Privileges", "Recognition", "Nothing/Expected"]
      }
    ]
  },
  technology: {
    name: "Technology & Internet",
    icon: "📱",
    questions: [
      {
        civilian: "What's the best social media platform?",
        impostor: "What's the most toxic social media?",
        choices: ["Instagram", "TikTok", "Twitter/X", "Facebook"]
      },
      {
        civilian: "What's the most useful phone feature?",
        impostor: "What phone feature is pointless?",
        choices: ["Camera", "GPS", "Social Apps", "Flashlight"]
      },
      {
        civilian: "What's the best tech invention?",
        impostor: "What tech is most overrated?",
        choices: ["Smartphone", "Internet", "AI", "VR"]
      },
      {
        civilian: "What app category is most useful?",
        impostor: "What apps are annoying?",
        choices: ["Productivity", "Social Media", "Gaming", "Shopping"]
      },
      {
        civilian: "What's the best way to communicate online?",
        impostor: "What's the most impersonal communication?",
        choices: ["Text/SMS", "Voice Call", "Video Call", "Email"]
      },
      {
        civilian: "What tech skill is most important?",
        impostor: "What tech skill is becoming obsolete?",
        choices: ["Coding", "Typing", "Video Editing", "Digital Marketing"]
      },
      {
        civilian: "What's your ideal screen time?",
        impostor: "What screen time is unhealthy?",
        choices: ["1-2 hours", "3-4 hours", "5-6 hours", "7+ hours"]
      },
      {
        civilian: "What's the best streaming content?",
        impostor: "What streaming content is oversaturated?",
        choices: ["Movies/Shows", "Gaming", "Podcasts", "Music"]
      },
      {
        civilian: "What makes a good password?",
        impostor: "What's a terrible password practice?",
        choices: ["Long & Complex", "Password Manager", "Same Everywhere", "Easy to Remember"]
      },
      {
        civilian: "What future tech are you most excited for?",
        impostor: "What future tech is scary?",
        choices: ["Full AI", "Space Travel", "Brain Implants", "Immortality Tech"]
      }
    ]
  }
};

export const getRandomQuestion = (packId, usedQuestions = []) => {
  const pack = questionPacks[packId];
  if (!pack) return null;
  
  // Filter out already used questions
  const availableQuestions = pack.questions.filter(q => 
    !usedQuestions.some(used => 
      used.civilian === q.civilian && used.impostor === q.impostor
    )
  );
  
  // If all questions used, reset and use all questions
  const questions = availableQuestions.length > 0 ? availableQuestions : pack.questions;
  
  return questions[Math.floor(Math.random() * questions.length)];
};

export const getAllPackIds = () => {
  return Object.keys(questionPacks);
};

export const getPackInfo = (packId) => {
  return questionPacks[packId];
};