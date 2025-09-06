// Support for CSS modules
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

// Support for image imports
declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.gif';
declare module '*.svg' {
  import React = require('react');
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

// Global type declarations
declare namespace NodeJS {
  interface ProcessEnv {
    // Supabase
    NEXT_PUBLIC_SUPABASE_URL: string;
    NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
    SUPABASE_SERVICE_ROLE_KEY: string;
    
    // OpenAI
    OPENAI_API_KEY: string;
    
    // Environment
    NODE_ENV: 'development' | 'production' | 'test';
    
    // Next.js
    NEXT_TELEMETRY_DISABLED?: string;
    
    // Application specific
    RATE_LIMIT_WINDOW_MS?: string;
    RATE_LIMIT_MAX_REQUESTS?: string;
    LOG_LEVEL?: 'error' | 'warn' | 'info' | 'debug' | 'trace';
    
    // Feature flags
    [key: `NEXT_PUBLIC_${string}`]: string | undefined;
  }
}

// Extend Window interface for browser-specific properties
interface Window {
  // Add any browser globals used in your app
  ENV: {
    NEXT_PUBLIC_SUPABASE_URL: string;
    NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
  };
}
