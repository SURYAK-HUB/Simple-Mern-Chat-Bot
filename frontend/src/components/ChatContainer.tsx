import React, { useState, useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { ChatHeader } from './ChatHeader';
import { TypingIndicator } from './TypingIndicator';

interface Message {
  id: number;
  username: string;
  content: string;
  type: 'user' | 'bot';
  timestamp: string;
}

export const ChatContainer: React.FC = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [username, setUsername] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io('http://localhost:3001');
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to server');
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
      console.log('Disconnected from server');
    });

    newSocket.on('chat_history', (history: Message[]) => {
      setMessages(history);
    });

    newSocket.on('new_message', (message: Message) => {
      setMessages(prev => [...prev, message]);
    });

    newSocket.on('user_typing', (data: { username: string }) => {
      setTypingUsers(prev => [...prev.filter(user => user !== data.username), data.username]);
    });

    newSocket.on('user_stop_typing', (data: { username: string }) => {
      setTypingUsers(prev => prev.filter(user => user !== data.username));
    });

    return () => {
      newSocket.close();
    };
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = (message: string) => {
    if (socket && message.trim() && username.trim()) {
      socket.emit('send_message', { message: message.trim(), username });
    }
  };

  const handleTyping = (isTyping: boolean) => {
    if (socket && username.trim()) {
      if (isTyping) {
        socket.emit('typing', { username });
      } else {
        socket.emit('stop_typing', { username });
      }
    }
  };

  if (!username) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
            Welcome to ChatBot
          </h1>
          <p className="text-gray-600 text-center mb-6">
            Enter your name to start chatting
          </p>
          <input
            type="text"
            placeholder="Your name..."
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const target = e.target as HTMLInputElement;
                if (target.value.trim()) {
                  setUsername(target.value.trim());
                }
              }
            }}
          />
          <p className="text-sm text-gray-500 text-center mt-4">
            Press Enter to continue
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto h-screen max-h-[calc(100vh-2rem)] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
        <ChatHeader username={username} isConnected={isConnected} />
        
        <div className="flex-1 flex flex-col min-h-0">
          <MessageList messages={messages} currentUser={username} />
          <TypingIndicator typingUsers={typingUsers.filter(user => user !== username)} />
          <div ref={messagesEndRef} />
        </div>
        
        <MessageInput onSendMessage={sendMessage} onTyping={handleTyping} />
      </div>
    </div>
  );
};