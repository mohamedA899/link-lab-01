import React, { useEffect } from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { ImageIcon } from './icons/ImageIcon';

interface PostPreviewProps {
  image: string | null;
  content: string;
  setContent: (content: string) => void;
  mediumArticle: string;
  setMediumArticle: (article: string) => void;
  isLoadingImage: boolean;
}

const SkeletonLoader = () => (
    <div className="w-full h-full bg-slate-700/50 animate-pulse"></div>
);

const PostPreview: React.FC<PostPreviewProps> = ({ image, content, setContent, mediumArticle, setMediumArticle, isLoadingImage }) => {
  useEffect(() => {
    const handler = setTimeout(() => {
      if (content) {
        localStorage.setItem('socialPostDraft', content);
      } else {
        localStorage.removeItem('socialPostDraft');
      }
    }, 500); // Debounce time

    return () => {
      clearTimeout(handler);
    };
  }, [content]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (mediumArticle) {
        localStorage.setItem('mediumArticleDraft', mediumArticle);
      } else {
        localStorage.removeItem('mediumArticleDraft');
      }
    }, 500); // Debounce time

    return () => {
      clearTimeout(handler);
    };
  }, [mediumArticle]);

  return (
    <div className="bg-white/5 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-white/10 space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 bg-gradient-to-br from-blue-600 to-indigo-500 text-white rounded-full h-10 w-10 text-lg font-bold flex items-center justify-center">2</div>
        <h2 className="text-2xl font-bold text-white">
          Preview & Edit
        </h2>
      </div>
      <div className="w-full h-80 bg-slate-900/50 rounded-xl flex items-center justify-center border border-white/10 overflow-hidden relative group">
        {isLoadingImage ? (
          <SkeletonLoader />
        ) : image ? (
          <img src={image} alt="Generated post visual" className="w-full h-full object-cover" />
        ) : (
          <div className="text-center text-slate-500 p-4 flex flex-col items-center gap-3">
            <ImageIcon className="w-16 h-16 text-slate-600" />
            <p className="mt-2 font-medium">Your generated image will appear here.</p>
          </div>
        )}
         {image && !isLoadingImage && (
            <a
              href={image}
              download="social-post-image.jpg"
              className="absolute bottom-4 right-4 inline-flex items-center justify-center gap-2 bg-slate-900/60 backdrop-blur border border-white/10 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 opacity-0 group-hover:opacity-100"
            >
              <DownloadIcon className="w-5 h-5" />
              Download
            </a>
         )}
      </div>

      {mediumArticle && (
         <div>
            <label htmlFor="medium-article" className="block text-sm font-medium text-slate-300 mb-2">
              Medium Article Content
            </label>
            <textarea
              id="medium-article"
              value={mediumArticle}
              onChange={(e) => setMediumArticle(e.target.value)}
              placeholder="Generated Medium article will appear here."
              className="w-full h-64 bg-slate-900/50 border border-white/10 rounded-lg p-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
        </div>
      )}

      <div>
        <label htmlFor="social-post" className="block text-sm font-medium text-slate-300 mb-2">
            Social Post Content
        </label>
        <textarea
          id="social-post"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Generated content will appear here. You can edit it directly."
          className="w-full h-48 bg-slate-900/50 border border-white/10 rounded-lg p-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
      </div>
    </div>
  );
};

export default PostPreview;