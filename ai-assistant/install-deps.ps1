# Install development dependencies
npm install --save-dev @types/react @types/react-dom @types/node @types/react-dom @types/react @types/node

# Install production dependencies
npm install next@14.1.0 react@18.2.0 react-dom@18.2.0 @supabase/supabase-js@2.39.0 @supabase/ssr @supabase/auth-helpers-nextjs openai @tailwindcss/forms autopostcss postcss tailwindcss

# Create types directory if it doesn't exist
if (-not (Test-Path -Path "src/types")) {
    New-Item -ItemType Directory -Path "src/types"
}

# Create a custom.d.ts file for global type declarations
@'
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
    NEXT_PUBLIC_SUPABASE_URL: string;
    NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
    SUPABASE_SERVICE_ROLE_KEY: string;
    OPENAI_API_KEY: string;
  }
}
'@ | Out-File -FilePath "src/types/global.d.ts" -Encoding utf8

Write-Host "Dependencies installed and type declarations created successfully!" -ForegroundColor Green
