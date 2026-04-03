import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { UploadSection } from './components/UploadSection';
import { FormSection } from './components/FormSection';
import { ResultGallery } from './components/ResultGallery';
import { EventDetails, UploadedFile, GeneratedImage } from './types';
import { generateEventFlyer } from './services/geminiService';

const App: React.FC = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | undefined>(undefined);
  
  const [eventDetails, setEventDetails] = useState<EventDetails>({
    name: '',
    eventNumber: '',
    subHeadline: '',
    city: '',
    country: '',
    date: '',
    venue: '',
    language: 'Spanish',
    promotionType: 'Ticket Sales',
    flag: '🏳️',
    selectedEventId: '',
    certifications: [],
    extraInstructions: ''
  });
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const checkApiKey = async () => {
      if (window.aistudio && window.aistudio.hasSelectedApiKey) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(hasKey);
      } else {
        // If not in AI Studio environment, assume true or handle accordingly
        setHasApiKey(true);
      }
    };
    checkApiKey();
  }, []);

  const handleSelectApiKey = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
      // Assume success to mitigate race condition
      setHasApiKey(true);
    }
  };

  const handleFilesAdded = useCallback((newFiles: File[]) => {
    const newUploadedFiles = newFiles.map(file => ({
      id: Math.random().toString(36).substring(7),
      file,
      previewUrl: URL.createObjectURL(file)
    }));
    setFiles(prev => [...prev, ...newUploadedFiles]);
  }, []);

  const handleRemoveFile = useCallback((id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  }, []);

  const handleLogoUpload = useCallback((file: File) => {
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  }, []);

  const handleGenerate = async () => {
    if (files.length === 0) return;

    setIsGenerating(true);
    
    // Initialize result placeholders
    const newGeneratedPlaceholders: GeneratedImage[] = files.map(f => ({
      id: Math.random().toString(36).substring(7),
      sourceFileId: f.id,
      originalName: f.file.name,
      imageUrl: '',
      status: 'generating'
    }));

    // Prepend new tasks to the list
    setGeneratedImages(prev => [...newGeneratedPlaceholders, ...prev]);

    const promises = newGeneratedPlaceholders.map(async (placeholder) => {
      const sourceFile = files.find(f => f.id === placeholder.sourceFileId); 
      if (!sourceFile) return;

      try {
        const generatedImageUrl = await generateEventFlyer(sourceFile.file, logoFile, eventDetails);
        
        setGeneratedImages(prev => prev.map(img => 
          img.id === placeholder.id 
            ? { ...img, status: 'completed', imageUrl: generatedImageUrl }
            : img
        ));
      } catch (error: any) {
        setGeneratedImages(prev => prev.map(img => 
          img.id === placeholder.id 
            ? { ...img, status: 'failed', error: error.message || 'Failed to generate image' }
            : img
        ));
      }
    });

    await Promise.all(promises);
    setIsGenerating(false);
  };

  const handleRegenerate = async (imageId: string, reason?: string, customPrompt?: string) => {
    const imageEntry = generatedImages.find(img => img.id === imageId);
    if (!imageEntry) return;

    const sourceFileEntry = files.find(f => f.id === imageEntry.sourceFileId);
    if (!sourceFileEntry) {
        // If file was removed, we can't regenerate from original, but maybe we could keep reference? 
        // For now, assume file exists.
        alert("Original source file not found (maybe removed?)");
        return;
    }

    // Update status to generating
    setGeneratedImages(prev => prev.map(img => 
      img.id === imageId ? { ...img, status: 'generating', error: undefined, regenerationReason: reason, customPrompt: customPrompt } : img
    ));

    try {
      const generatedImageUrl = await generateEventFlyer(sourceFileEntry.file, logoFile, eventDetails, reason, customPrompt);
       setGeneratedImages(prev => prev.map(img => 
          img.id === imageId 
            ? { ...img, status: 'completed', imageUrl: generatedImageUrl }
            : img
        ));
    } catch (error: any) {
        setGeneratedImages(prev => prev.map(img => 
          img.id === imageId 
            ? { ...img, status: 'failed', error: error.message || 'Failed to regenerate' }
            : img
        ));
    }
  };

  const canGenerate = files.length > 0 && 
                      logoFile !== null &&
                      eventDetails.city.trim() !== '' && 
                      eventDetails.country.trim() !== '' &&
                      eventDetails.date.trim() !== '';

  if (!hasApiKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-slate-50">
        <div className="text-center space-y-4 p-8 bg-slate-800 rounded-xl max-w-md">
          <h2 className="text-2xl font-bold">API Key Required</h2>
          <p className="text-slate-300">
            This application uses a high-quality image generation model that requires your own Gemini API key from a paid Google Cloud project.
          </p>
          <p className="text-sm text-slate-400">
            Learn more about <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">billing and pricing</a>.
          </p>
          <button
            onClick={handleSelectApiKey}
            className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-lg font-medium transition-colors"
          >
            Select API Key
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <UploadSection 
              files={files} 
              onFilesAdded={handleFilesAdded} 
              onRemoveFile={handleRemoveFile} 
            />
            
            <div className="block lg:hidden">
              <FormSection 
                details={eventDetails} 
                onChange={setEventDetails} 
                onGenerate={handleGenerate}
                onLogoUpload={handleLogoUpload}
                logoPreview={logoPreview}
                isGenerating={isGenerating}
                canGenerate={canGenerate}
              />
            </div>

            <ResultGallery images={generatedImages} onRegenerate={handleRegenerate} />
          </div>

          <div className="hidden lg:block lg:col-span-1">
             <div className="sticky top-28">
               <FormSection 
                  details={eventDetails} 
                  onChange={setEventDetails} 
                  onGenerate={handleGenerate}
                  onLogoUpload={handleLogoUpload}
                  logoPreview={logoPreview}
                  isGenerating={isGenerating}
                  canGenerate={canGenerate}
                />
             </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;
