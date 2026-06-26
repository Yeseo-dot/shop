import React, { useCallback, useState } from 'react';
import { UploadCloud, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onUpload: (file: File, previewUrl: string) => void;
}

export default function ImageUploader({ onUpload }: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    onUpload(file, url);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    // Not explicitly handling clearing upstream for now as per simple requirements
  };

  return (
    <div
      className={`relative w-full h-64 border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-6 transition-all duration-200 cursor-pointer overflow-hidden ${
        dragActive ? 'border-indigo-500 bg-indigo-50/10' : 'border-zinc-700 bg-zinc-900/50 hover:bg-zinc-800/50'
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={() => document.getElementById('image-upload')?.click()}
    >
      <input
        id="image-upload"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
      
      {preview ? (
        <div className="absolute inset-0 w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
            <button
              onClick={clearImage}
              className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center text-zinc-400">
          <div className="p-4 bg-zinc-800 rounded-full mb-4">
            <UploadCloud size={32} className="text-indigo-400" />
          </div>
          <p className="text-lg font-medium text-zinc-200">Click or drag image to upload</p>
          <p className="text-sm mt-2">Supports JPG, PNG, WEBP</p>
        </div>
      )}
    </div>
  );
}
