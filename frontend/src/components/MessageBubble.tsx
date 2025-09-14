import React from 'react';
import { Bot, User } from 'lucide-react';

interface Message {
  id: number;
  username: string;
  content: string;
  type: 'user' | 'bot';
  timestamp: string;
}

interface MessageBubbleProps {
  message: Message;
  isCurrentUser: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isCurrentUser }) => {
  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`flex items-start space-x-3 animate-fadeIn ${
      isCurrentUser ? 'flex-row-reverse space-x-reverse' : ''
    }`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        message.type === 'bot' 
          ? 'bg-blue-500 text-white' 
          : 'bg-gray-500 text-white'
      }`}>
        {message.type === 'bot' ? <Bot size={16} /> : <User size={16} />}
      </div>
      
      <div className={`flex flex-col max-w-xs lg:max-w-md ${
        isCurrentUser ? 'items-end' : 'items-start'
      }`}>
        <div className={`px-4 py-3 rounded-2xl shadow-sm ${
          isCurrentUser 
            ? 'bg-blue-500 text-white rounded-br-md' 
            : message.type === 'bot'
            ? 'bg-gray-100 text-gray-800 rounded-bl-md'
            : 'bg-gray-200 text-gray-800 rounded-bl-md'
        }`}>
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>
        
        <div className={`flex items-center space-x-2 mt-1 text-xs text-gray-500 ${
          isCurrentUser ? 'flex-row-reverse space-x-reverse' : ''
        }`}>
          <span className="font-medium">{message.username}</span>
          <span>•</span>
          <span>{formatTime(message.timestamp)}</span>
        </div>
      </div>
    </div>
  );
};