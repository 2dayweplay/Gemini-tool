import React, { useState } from 'react';
import { GeneratedImage } from '../types';
import { REGENERATION_REASONS } from '../constants/data';

interface ResultGalleryProps {
  images: GeneratedImage[];
  onRegenerate: (id: string, reason?: string, customPrompt?: string) => void;
}

export const ResultGallery: React.FC<ResultGalleryProps> = ({ images, onRegenerate }) => {
  const [inputs, setInputs] = useState<Record<string, { reason: string; prompt: string }>>({});

  const handleInputChange = (id: string, field: 'reason' | 'prompt', value: string) => {
    setInputs(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  };

  if (images.length === 0) return null;

  return (
    <div className="mt-8">
       <h2 className="text-xl font-semibold text-white flex items-center mb-6">
            <svg className="w-5 h-5 mr-2 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Generated Results
        </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((img) => (
          <div key={img.id} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-xl transition-all hover:shadow-2xl">
            <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800">
              <span className="text-sm font-medium text-slate-300 truncate max-w-[200px]">{img.originalName}</span>
              <span className={`text-xs px-2 py-1 rounded-full border ${
                img.status === 'completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                img.status === 'failed' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                'bg-blue-500/10 text-blue-400 border-blue-500/20 animate-pulse'
              }`}>
                {img.status.toUpperCase()}
              </span>
            </div>
            
            <div className="relative aspect-w-4 aspect-h-3 bg-slate-900 flex items-center justify-center min-h-[300px]">
              {img.status === 'completed' ? (
                <img src={img.imageUrl} alt="Generated" className="object-contain w-full h-full" />
              ) : img.status === 'failed' ? (
                <div className="p-6 text-center">
                    <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                  <p className="text-red-400 mb-2">Generation Failed</p>
                  <p className="text-slate-500 text-sm">{img.error || "Unknown error occurred"}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mb-4"></div>
                  <p className="text-slate-400 animate-pulse">Designing new flyer...</p>
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-800 border-t border-slate-700 space-y-3">
              {/* Regeneration Controls */}
              <div className="space-y-2">
                <select
                  className="w-full bg-slate-900 border border-slate-600 rounded-md text-sm text-slate-300 px-3 py-2 focus:ring-1 focus:ring-indigo-500 outline-none"
                  value={inputs[img.id]?.reason || ''}
                  onChange={(e) => handleInputChange(img.id, 'reason', e.target.value)}
                  disabled={img.status === 'generating'}
                >
                  <option value="">Select reason for regeneration...</option>
                  {REGENERATION_REASONS.map((reason, idx) => (
                    <option key={idx} value={reason}>{reason}</option>
                  ))}
                </select>
                
                <textarea
                  className="w-full bg-slate-900 border border-slate-600 rounded-md text-sm text-slate-300 px-3 py-2 focus:ring-1 focus:ring-indigo-500 outline-none resize-none"
                  placeholder="Custom instructions (e.g., 'Make the logo bigger', 'Fix the date')"
                  rows={2}
                  value={inputs[img.id]?.prompt || ''}
                  onChange={(e) => handleInputChange(img.id, 'prompt', e.target.value)}
                  disabled={img.status === 'generating'}
                />
              </div>

              <div className="flex justify-between items-center gap-2 pt-2">
                <button
                  onClick={() => onRegenerate(img.id, inputs[img.id]?.reason, inputs[img.id]?.prompt)}
                  disabled={img.status === 'generating'}
                  className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-slate-600 text-sm font-medium rounded-md text-slate-300 bg-slate-700 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                  Regenerate
                </button>
                
                {img.status === 'completed' && (
                  <a 
                    href={img.imageUrl} 
                    download={`event_flyer_${img.id}.png`}
                    className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-colors"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                    Download
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
