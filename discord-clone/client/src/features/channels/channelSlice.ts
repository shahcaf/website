import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Message {
  id: string;
  content: string;
  timestamp: string;
  user: {
    id: string;
    name: string;
    avatar: string;
  };
}

interface Channel {
  id: string;
  name: string;
  type: 'text' | 'voice';
  messages: Message[];
}

interface Server {
  id: string;
  name: string;
  icon: string;
  channels: Channel[];
}

interface ChannelState {
  currentServer: Server | null;
  currentChannel: Channel | null;
  servers: Server[];
  loading: boolean;
  error: string | null;
}

const initialState: ChannelState = {
  currentServer: null,
  currentChannel: null,
  servers: [],
  loading: false,
  error: null,
};

const channelSlice = createSlice({
  name: 'channels',
  initialState,
  reducers: {
    setCurrentServer(state, action: PayloadAction<string>) {
      const server = state.servers.find(s => s.id === action.payload);
      if (server) {
        state.currentServer = server;
        state.currentChannel = server.channels[0] || null;
      }
    },
    setCurrentChannel(state, action: PayloadAction<string>) {
      if (!state.currentServer) return;
      const channel = state.currentServer.channels.find(c => c.id === action.payload);
      if (channel) {
        state.currentChannel = channel;
      }
    },
    addMessage(state, action: PayloadAction<{ channelId: string; message: Message }>) {
      const { channelId, message } = action.payload;
      if (!state.currentServer) return;
      
      const channel = state.currentServer.channels.find(c => c.id === channelId);
      if (channel) {
        channel.messages.push(message);
        // Update current channel if it's the one being updated
        if (state.currentChannel?.id === channelId) {
          state.currentChannel = { ...channel };
        }
      }
    },
    setServers(state, action: PayloadAction<Server[]>) {
      state.servers = action.payload;
      if (action.payload.length > 0) {
        state.currentServer = action.payload[0];
        if (action.payload[0].channels.length > 0) {
          state.currentChannel = action.payload[0].channels[0];
        }
      }
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const {
  setCurrentServer,
  setCurrentChannel,
  addMessage,
  setServers,
  setLoading,
  setError,
} = channelSlice.actions;

export default channelSlice.reducer;
