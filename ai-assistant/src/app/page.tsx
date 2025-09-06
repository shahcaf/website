'use client';

import { useState, useRef, useEffect, FormEvent, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

// Define the Message type
interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

// Define the response type from the chat API
interface ChatResponse {
  reply: string;
  error?: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messageCount, setMessageCount] = useState<number>(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user, signOut, loading: authLoading } = useAuth();
  const router = useRouter();

  const scrollToBottom = (): void => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const trimmedInput = input.trim();
    
    if (!trimmedInput || isLoading) return;

    const userMessage: Message = { role: 'user', content: trimmedInput };
    setMessages((prev: Message[]) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: trimmedInput }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get response from the server');
      }

      const data: ChatResponse = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      setMessages((prev: Message[]) => [
        ...prev, 
        { 
          role: 'assistant', 
          content: data.reply 
        }
      ]);
      
      setMessageCount((prev: number) => prev + 1);
    } catch (error) {
      console.error('Error:', error);
      
      setMessages((prev: Message[]) => [
        ...prev, 
        { 
          role: 'assistant', 
          content: error instanceof Error 
            ? error.message 
            : 'Sorry, I encountered an error. Please try again.'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setInput(e.target.value);
  };

  if (authLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div 
          className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"
          aria-label="Loading..."
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">AI Assistant</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              Messages today: {messageCount}/50
            </span>
            <button
              onClick={() => signOut()}
              className="px-3 py-1 text-sm text-red-600 hover:text-red-800 transition-colors"
              aria-label="Sign out"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 max-w-4xl w-full mx-auto">
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 mt-20">
              <p>How can I help you today?</p>
              <p className="text-sm mt-2">
                Ask me anything, and I'll do my best to assist you!
              </p>
            </div>
          ) : (
            messages.map((msg, index) => (
              <div
                key={`msg-${index}`}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-3/4 rounded-lg px-4 py-2 ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-white border border-gray-200 rounded-bl-none'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex items-center space-x-2" aria-label="Loading response">
              {[0, 1, 2].map((i) => (
                <div
                  key={`dot-${i}`}
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 100}ms` }}
                />
              ))}
            </div>
          )}
          <div ref={messagesEndRef} aria-hidden="true" />
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 p-4">
        <form 
          onSubmit={handleSubmit} 
          className="max-w-4xl mx-auto flex space-x-2"
          aria-label="Chat form"
        >
          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
            disabled={isLoading || messageCount >= 50}
            aria-label="Type your message"
            maxLength={1000}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim() || messageCount >= 50}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Send message"
          >
            {isLoading ? 'Sending...' : 'Send'}
          </button>
        </form>
        {messageCount >= 50 && (
          <p className="text-center text-sm text-red-600 mt-2">
            You've reached your daily message limit. Please come back tomorrow!
          </p>
        )}
      </footer>
    </div>
  );
}
