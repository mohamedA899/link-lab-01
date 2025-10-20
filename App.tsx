import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import PostPreview from './components/PostPreview';
import ShareButtons from './components/ShareButtons';
import { generateContent, generateImage } from './services/geminiService';
import { ErrorIcon } from './components/icons/ErrorIcon';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [websiteLink, setWebsiteLink] = useState<string>('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [scheduleDate, setScheduleDate] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [generatedMediumArticle, setGeneratedMediumArticle] = useState<string>('');
  const [isLoadingImage, setIsLoadingImage] = useState<boolean>(false);
  const [isLoadingContent, setIsLoadingContent] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedContent = localStorage.getItem('socialPostDraft');
    if (savedContent) {
      setGeneratedContent(savedContent);
    }
    const savedMediumArticle = localStorage.getItem('mediumArticleDraft');
    if (savedMediumArticle) {
      setGeneratedMediumArticle(savedMediumArticle);
    }
  }, []);

  const handleGenerateContent = async () => {
    if (!prompt || !websiteLink) {
      setError('Please provide a topic and a website link.');
      return;
    }
    if (selectedPlatforms.length === 0) {
        setError('Please select at least one social media platform.');
        return;
    }
    setIsLoadingContent(true);
    setError(null);
    setGeneratedContent('');
    setGeneratedMediumArticle('');

    try {
      const { socialPost, mediumArticle } = await generateContent(prompt, websiteLink, selectedPlatforms);
      setGeneratedContent(socialPost);
      if (mediumArticle) {
        setGeneratedMediumArticle(mediumArticle);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred while generating content.');
      console.error(err);
    } finally {
      setIsLoadingContent(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!prompt) {
      setError('Please provide a topic to generate an image.');
      return;
    }
    setIsLoadingImage(true);
    setError(null);
    try {
      const imageB64 = await generateImage(prompt);
      setGeneratedImage(`data:image/jpeg;base64,${imageB64}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred while generating the image.');
      console.error(err);
    } finally {
      setIsLoadingImage(false);
    }
  };

  return (
    <div className="min-h-screen font-sans p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-7xl">
        <Header />
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-1 flex flex-col gap-8">
            <InputForm
              prompt={prompt}
              setPrompt={setPrompt}
              websiteLink={websiteLink}
              setWebsiteLink={setWebsiteLink}
              selectedPlatforms={selectedPlatforms}
              setSelectedPlatforms={setSelectedPlatforms}
              scheduleDate={scheduleDate}
              setScheduleDate={setScheduleDate}
              onGenerateContent={handleGenerateContent}
              onGenerateImage={handleGenerateImage}
              isLoadingContent={isLoadingContent}
              isLoadingImage={isLoadingImage}
            />
          </div>
          <div className="lg:col-span-2 flex flex-col gap-8">
             {error && (
              <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl" role="alert">
                <ErrorIcon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                    <strong className="font-semibold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
              </div>
            )}
            <PostPreview
              image={generatedImage}
              content={generatedContent}
              setContent={setGeneratedContent}
              mediumArticle={generatedMediumArticle}
              setMediumArticle={setGeneratedMediumArticle}
              isLoadingImage={isLoadingImage}
            />
            <ShareButtons
              content={generatedContent}
              websiteLink={websiteLink}
              image={generatedImage}
              mediumArticle={generatedMediumArticle}
              scheduleDate={scheduleDate}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;