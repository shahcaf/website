import { VideoCard } from '@/components/video-card';

const videos = [
  {
    id: '1',
    username: '@user1',
    caption: 'Check out this amazing video! #trending',
    likes: '1.2K',
    comments: '245',
    shares: '56',
    song: 'Original Sound - User1',
    videoUrl: '/sample1.mp4',
    userImage: 'https://randomuser.me/api/portraits/men/1.jpg',
  },
  {
    id: '2',
    username: '@user2',
    caption: 'Beautiful day at the beach! #summer',
    likes: '3.4K',
    comments: '512',
    shares: '128',
    song: 'Summer Vibes - Chill Music',
    videoUrl: '/sample2.mp4',
    userImage: 'https://randomuser.me/api/portraits/women/1.jpg',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-10 bg-black bg-opacity-50 backdrop-blur-md p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">TikTok</h1>
          <div className="flex space-x-4">
            <button className="p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Video Feed */}
      <div className="flex-1 overflow-y-auto pt-16 pb-24 snap-y snap-mandatory h-screen">
        {videos.map((video) => (
          <div key={video.id} className="snap-start h-screen w-full">
            <VideoCard video={video} />
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-black bg-opacity-90 backdrop-blur-md border-t border-gray-800 p-3">
        <div className="flex justify-around items-center">
          <button className="p-2">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
          </button>
          <button className="p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button className="p-2 bg-pink-600 rounded-full p-3 -mt-8">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
            </svg>
          </button>
          <button className="p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button className="p-2">
            <div className="w-6 h-6 rounded-full bg-gray-500"></div>
          </button>
        </div>
      </nav>
    </div>
  );
}
