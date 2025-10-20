import React, { useState, useEffect } from 'react';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { PinterestIcon } from './icons/PinterestIcon';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { TwitterIcon } from './icons/TwitterIcon';
import { InfoIcon } from './icons/InfoIcon';
import { CheckIcon } from './icons/CheckIcon';
import { CalendarIcon } from './icons/CalendarIcon';

interface ShareButtonsProps {
  content: string;
  websiteLink: string;
  image: string | null;
  mediumArticle: string;
  scheduleDate: string;
}

const TWITTER_CHAR_LIMIT = 280;
const PINTEREST_CHAR_LIMIT = 500;

const ShareButtons: React.FC<ShareButtonsProps> = ({ content, websiteLink, image, mediumArticle, scheduleDate }) => {
  const [copied, setCopied] = useState(false);
  const [scheduled, setScheduled] = useState(false);
  const [warnings, setWarnings] = useState<{ [key: string]: string }>({});

  const hasContent = content || mediumArticle;
  const disabled = !hasContent || !websiteLink;
  const imageDisabled = disabled || !image;
  const contentForCopy = mediumArticle || content;

  useEffect(() => {
    const newWarnings: { [key: string]: string } = {};
    if (content.length > TWITTER_CHAR_LIMIT) {
      newWarnings.twitter = `Post is ${content.length - TWITTER_CHAR_LIMIT} characters too long for Twitter.`;
    }
    if (content.length > PINTEREST_CHAR_LIMIT) {
      newWarnings.pinterest = `Description is ${content.length - PINTEREST_CHAR_LIMIT} characters too long for Pinterest.`;
    }
    setWarnings(newWarnings);
  }, [content]);

  const handleCopy = () => {
    navigator.clipboard.writeText(contentForCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleSchedule = () => {
    console.log("--- Scheduling Post ---");
    console.log("Scheduled Time:", new Date(scheduleDate).toLocaleString());
    console.log("Website Link:", websiteLink);
    console.log("Image Data:", image ? 'Image available' : 'No image');
    console.log("Content:", contentForCopy);
    console.log("-----------------------");
    setScheduled(true);
    setTimeout(() => setScheduled(false), 2000);
  };

  const encodedContent = encodeURIComponent(content);
  const encodedLink = encodeURIComponent(websiteLink);
  
  const linkedinShareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodedLink}&title=${encodeURIComponent('Check this out!')}&summary=${encodedContent}`;
  const pinterestShareUrl = `https://www.pinterest.com/pin/create/button/?url=${encodedLink}&description=${encodedContent}`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodedContent}`;

  const ShareButton = ({ platform, href, bgColor, hoverBgColor, icon, text, warning, isDisabled }: any) => (
    <div className="flex flex-col">
      <a
        href={isDisabled ? '#' : href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center w-full px-4 py-3 rounded-lg font-semibold text-white transition-all transform hover:scale-105 ${isDisabled ? 'bg-slate-600/50 cursor-not-allowed opacity-70' : `${bgColor} ${hoverBgColor}`}`}
        onClick={(e) => isDisabled && e.preventDefault()}
        aria-disabled={isDisabled}
      >
        {icon}
        {text}
      </a>
      {warning && !isDisabled && (
          <p className="mt-1.5 text-xs text-yellow-400 text-center">{warning}</p>
      )}
    </div>
  );

  return (
    <div className="bg-white/5 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-white/10">
       <div className="flex items-center gap-4">
        <div className="flex-shrink-0 bg-gradient-to-br from-blue-600 to-indigo-500 text-white rounded-full h-10 w-10 text-lg font-bold flex items-center justify-center">3</div>
        <h2 className="text-2xl font-bold text-white">
          Share Your Post
        </h2>
      </div>
      <div className="flex items-start gap-3 bg-slate-800/50 rounded-lg p-3 mt-4 text-sm text-slate-300 border border-white/10">
          <InfoIcon className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
          <p><span className="font-bold text-slate-200">Tip:</span> To include your image, download it from the preview, then upload it directly to the social media platform.</p>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ShareButton 
          platform="linkedin"
          href={linkedinShareUrl}
          bgColor="bg-[#0A66C2]"
          hoverBgColor="hover:bg-[#004182]"
          icon={<LinkedInIcon className="w-5 h-5 mr-2" />}
          text="LinkedIn"
          isDisabled={disabled || !content}
        />
        <ShareButton 
          platform="twitter"
          href={twitterShareUrl}
          bgColor="bg-slate-800"
          hoverBgColor="hover:bg-black"
          icon={<TwitterIcon className="w-5 h-5 mr-2" />}
          text="Twitter"
          warning={warnings.twitter}
          isDisabled={disabled || !content}
        />
        <ShareButton 
          platform="pinterest"
          href={pinterestShareUrl}
          bgColor="bg-[#E60023]"
          hoverBgColor="hover:bg-[#B8001C]"
          icon={<PinterestIcon className="w-5 h-5 mr-2" />}
          text="Pinterest"
          warning={warnings.pinterest}
          isDisabled={imageDisabled || !content}
        />
         <button
          onClick={handleSchedule}
          disabled={disabled || !scheduleDate}
          className={`flex items-center justify-center w-full px-4 py-3 rounded-lg font-semibold text-white transition-all transform hover:scale-105 ${disabled || !scheduleDate ? 'bg-slate-600/50 cursor-not-allowed opacity-70' : 'bg-green-600 hover:bg-green-700'}`}
        >
          {scheduled ? (
              <>
                <CheckIcon className="w-5 h-5 mr-2" />
                Scheduled!
              </>
            ) : (
              <>
                <CalendarIcon className="w-5 h-5 mr-2" />
                Schedule
              </>
          )}
        </button>
      </div>
       <div className="mt-4 grid grid-cols-1 gap-4">
         <button
          onClick={handleCopy}
          disabled={disabled}
          className={`flex items-center justify-center w-full px-4 py-3 rounded-lg font-semibold text-white transition-all transform hover:scale-105 ${disabled ? 'bg-slate-600/50 cursor-not-allowed opacity-70' : 'bg-slate-700 hover:bg-slate-600'}`}
        >
          {copied ? (
            <>
              <CheckIcon className="w-5 h-5 mr-2 text-green-400" />
              Content Copied!
            </>
          ) : (
            <>
              <ClipboardIcon className="w-5 h-5 mr-2" />
              Copy for Medium
            </>
          )}
        </button>
      </div>
      <div className="mt-4 text-center">
        <a href="https://medium.com/new-story" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-blue-400 underline">
          Create a new story on Medium
        </a>
      </div>
    </div>
  );
};

export default ShareButtons;