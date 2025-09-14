export class BotService {
  constructor() {
    this.responses = {
      greeting: [
        "Hello! How can I help you today?",
        "Hi there! What's on your mind?",
        "Hey! Nice to meet you!",
        "Greetings! How are you doing?"
      ],
      farewell: [
        "Goodbye! Have a great day!",
        "See you later!",
        "Take care!",
        "Until next time!"
      ],
      help: [
        "I can help you with basic questions and have a friendly conversation!",
        "I'm here to chat! Ask me anything you'd like.",
        "I can discuss various topics with you. What interests you?"
      ],
      default: [
        "That's interesting! Tell me more.",
        "I see! What do you think about that?",
        "Thanks for sharing that with me!",
        "How does that make you feel?",
        "That's a great point!",
        "I appreciate you telling me that.",
        "What else would you like to discuss?"
      ],
      question: [
        "That's a good question! What do you think?",
        "Interesting question! Let me think about that...",
        "Great question! I'd love to hear your thoughts on it too."
      ],
      compliment: [
        "Thank you so much! You're very kind.",
        "That means a lot to me, thank you!",
        "You're too sweet! I appreciate that."
      ]
    };
  }

  async generateResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check for greetings
    if (this.containsWords(lowerMessage, ['hello', 'hi', 'hey', 'greetings'])) {
      return this.getRandomResponse('greeting');
    }

    // Check for farewells
    if (this.containsWords(lowerMessage, ['bye', 'goodbye', 'see you', 'farewell'])) {
      return this.getRandomResponse('farewell');
    }

    // Check for help requests
    if (this.containsWords(lowerMessage, ['help', 'assist', 'support'])) {
      return this.getRandomResponse('help');
    }

    // Check for questions
    if (lowerMessage.includes('?')) {
      return this.getRandomResponse('question');
    }

    // Check for compliments
    if (this.containsWords(lowerMessage, ['nice', 'good', 'great', 'awesome', 'amazing', 'wonderful'])) {
      return this.getRandomResponse('compliment');
    }

    // Default response
    return this.getRandomResponse('default');
  }

  containsWords(message, words) {
    return words.some(word => message.includes(word));
  }

  getRandomResponse(category) {
    const responses = this.responses[category] || this.responses.default;
    return responses[Math.floor(Math.random() * responses.length)];
  }
}