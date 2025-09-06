'use client';

import { useState, useRef, useEffect } from 'react';
import { HeartIcon, ChatBubbleLeftIcon, BookmarkIcon, ShareIcon, MusicalNoteIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';

type Video = {
  id: string;
  username: string;
  caption: string;
  likes: string;
  comments: string;
  shares: string;
  song: string;
  videoUrl: string;
  userImage: string;
};

export function VideoCard({ video }: { video: Video }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(parseInt(video.likes.replace('K', '000').replace('.', '')));
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.8,
    };

    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        videoRef.current?.play().catch(error => console.log('Autoplay prevented:', error));
        setIsPlaying(true);
      } else {
        videoRef.current?.pause();
        setIsPlaying(false);
      }
    }, options);

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      videoRef.current?.pause();
    } else {
      videoRef.current?.play().catch(error => console.log('Playback failed:', error));
    }
    setIsPlaying(!isPlaying);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const formatLikeCount = (count: number): string => {
    if (count >= 1000000) {
      return (count / 1000000).toFixed(1) + 'M';
    } else if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
  };

  return (
    <div className="relative h-screen w-full snap-start overflow-hidden">
      {/* Video */}
      <div className="relative h-full w-full">
        <video
          ref={videoRef}
          onClick={togglePlay}
          loop
          muted
          className="h-full w-full object-cover"
          src={video.videoUrl}
          poster="/thumbnail-placeholder.jpg"
        />
        
        {/* Play/Pause Overlay */}
        {!isPlaying && (
          <div 
            className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30"
            onClick={togglePlay}
          >
            <div className="w-16 h-16 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* User info overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-center mb-2">
          <div className="w-10 h-10 rounded-full overflow-hidden mr-2 border-2 border-white">
            <img src={video.userImage} alt={video.username} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="font-semibold">{video.username}</p>
            <p className="text-sm text-gray-300">@{video.username.replace('@', '')}</p>
          </div>
        </div>
        <p className="text-sm mb-2 line-clamp-2">{video.caption}</p>
        <div className="flex items-center text-sm text-gray-300">
          <MusicalNoteIcon className="w-4 h-4 mr-1" />
          <span className="truncate">{video.song}</span>
        </div>
      </div>

      {/* Right side actions */}
      <div className="absolute bottom-24 right-2 flex flex-col items-center space-y-4">
        <button 
          onClick={handleLike}
          className="flex flex-col items-center"
        >
          <div className="p-2 rounded-full bg-black bg-opacity-40">
            {isLiked ? (
              <HeartIconSolid className="w-6 h-6 text-red-500" />
            ) : (
              <HeartIcon className="w-6 h-6 text-white" />
            )}
          </div>
          <span className="text-xs mt-1">{formatLikeCount(likeCount)}</span>
        </button>

        <button className="flex flex-col items-center">
          <div className="p-2 rounded-full bg-black bg-opacity-40">
            <ChatBubbleLeftIcon className="w-6 h-6 text-white" />
          </div>
          <span className="text-xs mt-1">{video.comments}</span>
        </button>

        <button className="flex flex-col items-center">
          <div className="p-2 rounded-full bg-black bg-opacity-40">
            <ShareIcon className="w-6 h-6 text-white" />
          </div>
          <span className="text-xs mt-1">{video.shares}</span>
        </button>

        <button className="p-2 rounded-full bg-black bg-opacity-40">
          <BookmarkIcon className="w-6 h-6 text-white" />
        </button>

        <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white">
          <img 
            src={video.userImage} 
            alt={video.username} 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
