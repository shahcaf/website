export interface Video {
  id: string;
  username: string;
  caption: string;
  likes: string;
  comments: string;
  shares: string;
  song: string;
  videoUrl: string;
  userImage: string;
}

export interface User {
  id: string;
  username: string;
  fullName: string;
  email: string;
  bio?: string;
  profileImage?: string;
  followers: number;
  following: number;
  likes: number;
  videos: Video[];
}

export interface Comment {
  id: string;
  user: {
    id: string;
    username: string;
    profileImage?: string;
  };
  text: string;
  likes: number;
  timestamp: string;
  replies?: Comment[];
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  user: {
    id: string;
    username: string;
    profileImage?: string;
  };
  videoId?: string;
  commentId?: string;
  timestamp: string;
  read: boolean;
}
