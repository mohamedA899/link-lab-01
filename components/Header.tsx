import React from 'react';
import { LogoIcon } from './icons/LogoIcon';

const Header: React.FC = () => {
  return (
    <header className="flex flex-col sm:flex-row items-center gap-4">
      <LogoIcon className="w-16 h-16" />
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
          Social Post AI Generator
        </h1>
        <p className="mt-1 text-base text-slate-400">
          Craft compelling social media posts in seconds with the power of AI.
        </p>
      </div>
    </header>
  );
};

export default Header;