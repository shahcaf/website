import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { addMessage } from '../features/channels/channelSlice';

const Chat: React.FC = () => {
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();
  
  const { currentChannel, currentServer } = useSelector((state: RootState) => ({
    currentChannel: state.channels.currentChannel,
    currentServer: state.channels.currentServer,
  }));

  useEffect(() => {
    scrollToBottom();
  }, [currentChannel?.messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !currentChannel || !currentServer) return;

    const newMessage = {
      id: Date.now().toString(),
      content: message,
      timestamp: new Date().toISOString(),
      user: {
        id: '1',
        name: 'You',
        avatar: '👤',
      },
    };

    dispatch(addMessage({
      channelId: currentChannel.id,
      message: newMessage,
    }));

    setMessage('');
  };

  if (!currentChannel || !currentServer) {
    return (
      <div className="flex-1 bg-discord-lightGray flex items-center justify-center">
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-white mb-2">Welcome to Discord Clone</h2>
          <p className="text-discord-sidebarText">Select a channel to start chatting!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-discord-lightGray">
      {/* Channel Header */}
      <div className="h-12 border-b border-discord-border flex items-center px-4 shadow-sm">
        <div className="flex items-center">
          <span className="text-2xl mr-2">#</span>
          <h2 className="font-bold text-white">{currentChannel.name}</h2>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {currentChannel.messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-discord-sidebarText">
            <p>No messages yet. Say hello!</p>
          </div>
        ) : (
          currentChannel.messages.map((msg) => (
            <div key={msg.id} className="flex items-start p-2 hover:bg-discord-hoverGray rounded">
              <div className="w-10 h-10 rounded-full bg-discord-blue flex items-center justify-center text-white font-bold mr-4">
                {msg.user.avatar}
              </div>
              <div>
                <div className="flex items-baseline">
                  <span className="font-bold text-white mr-2">{msg.user.name}</span>
                  <span className="text-xs text-discord-sidebarText">
                    {new Date(msg.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-discord-text">{msg.content}</p>
              </div>
              <div ref={messagesEndRef} />
            </div>
          ))
        )}
      </div>

      {/* Message Input */}
      <div className="p-4">
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Message #${currentChannel.name}`}
            className="w-full bg-discord-inputBg text-white rounded-lg px-4 py-2 pl-12 pr-24 focus:outline-none focus:ring-2 focus:ring-discord-blue"
          />
          <div className="absolute left-3 top-2.5 text-discord-sidebarText">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a1 1 0 10-1.415-1.414 3 3 0 01-4.242 0 1 1 0 00-1.415 1.414 5 5 0 007.072 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <button
            type="submit"
            className="absolute right-2 top-1.5 text-discord-sidebarText hover:text-white"
            disabled={!message.trim()}
          >
            <svg
              className={`w-6 h-6 ${message.trim() ? 'text-discord-blue' : 'text-discord-sidebarText'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
