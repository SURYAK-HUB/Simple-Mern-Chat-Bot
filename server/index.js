import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { ChatService } from './chatService.js';
import { BotService } from './botService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Services
const chatService = new ChatService();
const botService = new BotService();

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Send chat history to newly connected user
  socket.emit('chat_history', chatService.getMessages());

  // Handle new messages
  socket.on('send_message', async (data) => {
    const { message, username } = data;
    
    // Save user message
    const userMessage = chatService.addMessage(username, message, 'user');
    io.emit('new_message', userMessage);

    // Generate bot response
    setTimeout(async () => {
      const botResponse = await botService.generateResponse(message);
      const botMessage = chatService.addMessage('ChatBot', botResponse, 'bot');
      io.emit('new_message', botMessage);
    }, 1000); // Simulate thinking time
  });

  // Handle typing indicators
  socket.on('typing', (data) => {
    socket.broadcast.emit('user_typing', data);
  });

  socket.on('stop_typing', (data) => {
    socket.broadcast.emit('user_stop_typing', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Chat server is running' });
});

app.get('/api/messages', (req, res) => {
  res.json(chatService.getMessages());
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Chat server running on port ${PORT}`);
});