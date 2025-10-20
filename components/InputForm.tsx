import React from 'react';
import Loader from './Loader';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { PinterestIcon } from './icons/PinterestIcon';
import { MediumIcon } from './icons/MediumIcon';
import { TwitterIcon } from './icons/TwitterIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { ImageIcon } from './icons/ImageIcon';

interface InputFormProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  websiteLink: string;
  setWebsiteLink: (link: string) => void;
  selectedPlatforms: string[];
  setSelectedPlatforms: (platforms: string[]) => void;
  scheduleDate: string;
  setScheduleDate: (date: string) => void;
  onGenerateContent: () => void;
  onGenerateImage: () => void;
  isLoadingContent: boolean;
  isLoadingImage: boolean;
}

const platforms = [
  { name: 'LinkedIn', icon: <LinkedInIcon className="w-5 h-5" /> },
  { name: 'Pinterest', icon: <PinterestIcon className="w-5 h-5" /> },
  { name: 'Medium', icon: <MediumIcon className="w-5 h-5" /> },
  { name: 'Twitter', icon: <TwitterIcon className="w-5 h-5" /> }
];

const InputForm: React.FC<InputFormProps> = ({
  prompt,
  setPrompt,
  websiteLink,
  setWebsiteLink,
  selectedPlatforms,
  setSelectedPlatforms,
  scheduleDate,
  setScheduleDate,
  onGenerateContent,
  onGenerateImage,
  isLoadingContent,
  isLoadingImage,
}) => {

  const handlePlatformToggle = (platformName: string) => {
    setSelectedPlatforms(
      selectedPlatforms.includes(platformName)
        ? selectedPlatforms.filter((p) => p !== platformName)
        : [...selectedPlatforms, platformName]
    );
  };

  return (
    <div className="bg-white/5 backdrop-blur-md rounded-2xl shadow-lg p-6 space-y-6 border border-white/10 sticky top-8">
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 bg-gradient-to-br from-blue-600 to-indigo-500 text-white rounded-full h-10 w-10 text-lg font-bold flex items-center justify-center">1</div>
        <h2 className="text-2xl font-bold text-white">
          Create Your Post
        </h2>
      </div>
      <div className="space-y-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
            Post Topic
          </label>
          <input
            type="text"
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., The future of renewable energy"
            className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2.5 px-4 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>
        <div>
          <label htmlFor="websiteLink" className="block text-sm font-medium text-slate-300 mb-2">
            Your Website Link
          </label>
          <input
            type="url"
            id="websiteLink"
            value={websiteLink}
            onChange={(e) => setWebsiteLink(e.target.value)}
            placeholder="https://example.com"
            className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2.5 px-4 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>
        <div>
           <label htmlFor="scheduleDate" className="block text-sm font-medium text-slate-300 mb-2">
            Schedule Post (Optional)
          </label>
          <input
            type="datetime-local"
            id="scheduleDate"
            value={scheduleDate}
            onChange={(e) => setScheduleDate(e.target.value)}
            className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2.5 px-4 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition [color-scheme:dark]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Target Platform(s)
          </label>
          <div className="grid grid-cols-2 gap-3">
            {platforms.map((platform) => (
              <button
                key={platform.name}
                onClick={() => handlePlatformToggle(platform.name)}
                className={`flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-blue-500 ${
                  selectedPlatforms.includes(platform.name)
                    ? 'bg-blue-600/30 text-white ring-2 ring-blue-500'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {platform.icon}
                {platform.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 pt-2">
        <button
          onClick={onGenerateContent}
          disabled={isLoadingContent || !prompt || !websiteLink || selectedPlatforms.length === 0}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 border border-transparent text-base font-semibold rounded-lg shadow-lg text-white bg-gradient-to-r from-blue-600 to-indigo-500 hover:from-blue-700 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed disabled:opacity-70 transition-all transform hover:scale-105"
        >
          {isLoadingContent ? <Loader /> : <><SparklesIcon className="w-5 h-5"/> Generate Content</>}
        </button>
        <button
          onClick={onGenerateImage}
          disabled={isLoadingImage || !prompt}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 border border-white/10 text-base font-semibold rounded-lg shadow-sm text-slate-200 bg-white/5 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70 transition-all transform hover:scale-105"
        >
          {isLoadingImage ? <Loader /> : <><ImageIcon className="w-5 h-5"/> Generate Image</>}
        </button>
      </div>
    </div>
  );
};

export default InputForm;