import React from 'react';
import { Bot, Wifi, WifiOff } from 'lucide-react';

interface ChatHeaderProps {
  username: string;
  isConnected: boolean;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ username, isConnected }) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-2 rounded-full">
            <Bot size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold">ChatBot Assistant</h1>
            <p className="text-blue-100 text-sm">
              Welcome, {username}!
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {isConnected ? (
            <div className="flex items-center space-x-2 text-green-200">
              <Wifi size={18} />
              <span className="text-sm">Connected</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-red-200">
              <WifiOff size={18} />
              <span className="text-sm">Disconnected</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};