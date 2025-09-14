export class ChatService {
  constructor() {
    this.messages = [];
  }

  addMessage(username, content, type = 'user') {
    const message = {
      id: Date.now() + Math.random(),
      username,
      content,
      type,
      timestamp: new Date().toISOString()
    };
    
    this.messages.push(message);
    
    // Keep only last 100 messages in memory
    if (this.messages.length > 100) {
      this.messages = this.messages.slice(-100);
    }
    
    return message;
  }

  getMessages() {
    return this.messages;
  }

  clearMessages() {
    this.messages = [];
  }
}