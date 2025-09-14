import React from 'react';
import { MessageBubble } from './MessageBubble';

interface Message {
  id: number;
  username: string;
  content: string;
  type: 'user' | 'bot';
  timestamp: string;
}

interface MessageListProps {
  messages: Message[];
  currentUser: string;
}

export const MessageList: React.FC<MessageListProps> = ({ messages, currentUser }) => {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      {messages.length === 0 ? (
        <div className="text-center text-gray-500 mt-8">
          <p className="text-lg mb-2">👋 Start a conversation!</p>
          <p className="text-sm">Send a message to begin chatting with the bot</p>
        </div>
      ) : (
        messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isCurrentUser={message.username === currentUser}
          />
        ))
      )}
    </div>
  );
};