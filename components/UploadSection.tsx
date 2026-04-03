import React, { useRef } from 'react';
import { UploadedFile } from '../types';

interface UploadSectionProps {
  files: UploadedFile[];
  onFilesAdded: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
}

export const UploadSection: React.FC<UploadSectionProps> = ({ files, onFilesAdded, onRemoveFile }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesAdded(Array.from(e.target.files));
      // Reset input
      e.target.value = '';
    }
  };

  return (
    <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white flex items-center">
          <svg className="w-5 h-5 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          1. Upload Templates
        </h2>
        <span className="text-xs font-medium text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-full">
          {files.length} selected
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {files.map((file) => (
          <div key={file.id} className="relative group aspect-w-16 aspect-h-9 rounded-lg overflow-hidden bg-slate-900 border border-slate-700">
            <img src={file.previewUrl} alt="preview" className="object-cover w-full h-full" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                onClick={() => onRemoveFile(file.id)}
                className="bg-red-500/90 hover:bg-red-600 text-white p-2 rounded-full transform scale-90 hover:scale-100 transition-all"
                title="Remove image"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 text-xs truncate text-slate-300">
                {file.file.name}
            </div>
          </div>
        ))}
        
        <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-600 hover:border-indigo-500 hover:bg-slate-700/30 rounded-lg flex flex-col items-center justify-center min-h-[160px] cursor-pointer transition-all group"
        >
            <div className="p-4 rounded-full bg-slate-700 group-hover:bg-indigo-500/20 mb-3 transition-colors">
                <svg className="w-8 h-8 text-slate-400 group-hover:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
            </div>
            <p className="text-slate-400 group-hover:text-indigo-300 text-sm font-medium">Add Images</p>
            <p className="text-slate-500 text-xs mt-1">JPG, PNG supported</p>
        </div>
      </div>

      <input 
        type="file" 
        multiple 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleFileChange}
      />
    </div>
  );
};
