import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentServer, setCurrentChannel } from '../features/channels/channelSlice';
import { RootState } from '../app/store';

const Sidebar: React.FC = () => {
  const dispatch = useDispatch();
  const { currentServer, servers } = useSelector((state: RootState) => state.channels);

  if (!currentServer) return null;

  return (
    <div className="flex h-screen bg-discord-gray w-60 flex-shrink-0">
      <div className="w-16 bg-discord-dark flex flex-col items-center py-3 space-y-2">
        {servers.map((server) => (
          <button
            key={server.id}
            onClick={() => dispatch(setCurrentServer(server.id))}
            className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all duration-200 ${
              currentServer.id === server.id
                ? 'rounded-2xl bg-discord-blue text-white'
                : 'bg-discord-dark text-discord-lighterGray hover:bg-discord-hoverGray hover:rounded-2xl'
            }`}
          >
            {server.icon || '👋'}
          </button>
        ))}
        <button className="w-12 h-12 rounded-full bg-discord-lightGray text-discord-green hover:bg-discord-hoverGray flex items-center justify-center">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      <div className="flex-1 flex flex-col bg-discord-gray text-discord-lighterGray">
        <div className="h-12 border-b border-discord-border flex items-center px-4 shadow-sm">
          <h1 className="font-bold text-white">{currentServer.name}</h1>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="px-2 py-4">
            <div className="text-xs font-semibold text-discord-sidebarText px-2 mb-2">TEXT CHANNELS</div>
            {currentServer.channels
              .filter((channel) => channel.type === 'text')
              .map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => dispatch(setCurrentChannel(channel.id))}
                  className="flex items-center w-full px-2 py-1 rounded text-discord-sidebarText hover:bg-discord-hoverGray hover:text-white"
                >
                  <span className="text-lg mr-1">#</span>
                  <span>{channel.name}</span>
                </button>
              ))}
          </div>

          <div className="px-2 py-4">
            <div className="text-xs font-semibold text-discord-sidebarText px-2 mb-2">VOICE CHANNELS</div>
            {currentServer.channels
              .filter((channel) => channel.type === 'voice')
              .map((channel) => (
                <button
                  key={channel.id}
                  className="flex items-center w-full px-2 py-1 rounded text-discord-sidebarText hover:bg-discord-hoverGray hover:text-white"
                >
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{channel.name}</span>
                </button>
              ))}
          </div>
        </div>

        <div className="h-14 bg-discord-lightGray p-2 flex items-center">
          <div className="w-8 h-8 rounded-full bg-discord-blue flex items-center justify-center text-white font-bold mr-2">
            {currentServer.icon?.[0] || 'U'}
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-white">User</div>
            <div className="text-xs text-discord-sidebarText">#1234</div>
          </div>
          <div className="flex space-x-1">
            <button className="text-discord-sidebarText hover:text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <button className="text-discord-sidebarText hover:text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
