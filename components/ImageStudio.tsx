import React, { useState, useRef } from 'react';
import type { ImageMode } from '../types';
import { generateImage, editImage } from '../services/geminiService';
import { fileToBase64, downloadImage } from '../utils/fileUtils';

const LoadingSpinner = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);

const ImagePlaceholder = () => (
    <div className="w-full h-full bg-slate-800/50 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-700">
        <div className="text-center text-slate-500">
            <ImageIcon className="w-16 h-16 mx-auto" />
            <p className="mt-2 text-sm">Your image will appear here</p>
        </div>
    </div>
);

const ImageStudio: React.FC = () => {
    const [mode, setMode] = useState<ImageMode>('create');
    const [prompt, setPrompt] = useState('');
    const [inputImage, setInputImage] = useState<{ data: string; file: File; url: string } | null>(null);
    const [outputImage, setOutputImage] = useState<{ base64Image: string; mimeType: string; } | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);
    
    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            try {
                const base64Data = await fileToBase64(file);
                const url = URL.createObjectURL(file);
                setInputImage({ data: base64Data, file, url });
                setOutputImage(null); // Clear previous output when new image is uploaded
            } catch (err) {
                setError('Failed to load image.');
                console.error(err);
            }
        }
    };

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError('Prompt cannot be empty.');
            return;
        }
        if (mode === 'edit' && !inputImage) {
            setError('Please upload an image to edit.');
            return;
        }
        
        setIsLoading(true);
        setError('');
        setOutputImage(null);

        try {
            let result;
            if (mode === 'create') {
                result = await generateImage(prompt);
            } else if (inputImage) {
                result = await editImage(inputImage.data, inputImage.file.type, prompt);
            }
            if (result) {
                setOutputImage(result);
            }
        } catch (e: any) {
            setError(e.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const triggerFileUpload = () => {
        fileInputRef.current?.click();
    };

    const activeTabClasses = 'bg-primary text-white';
    const inactiveTabClasses = 'text-text-secondary bg-surface/50 hover:bg-surface/80';

    return (
        <div className="h-full flex flex-col space-y-6 animate-fade-in">
            <header>
                <h1 className="text-4xl font-bold text-text-primary">AI Image Studio</h1>
                <p className="text-text-secondary mt-1">Create and edit images with the power of AI.</p>
            </header>
            
            <div className="flex space-x-2 bg-surface p-1 rounded-xl">
                <button onClick={() => setMode('create')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors w-full ${mode === 'create' ? activeTabClasses : inactiveTabClasses}`}>Create Image</button>
                <button onClick={() => setMode('edit')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors w-full ${mode === 'edit' ? activeTabClasses : inactiveTabClasses}`}>Edit Image</button>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[400px]">
                {/* Input/Original Image */}
                <div className="bg-surface/50 rounded-xl p-4 flex flex-col items-center justify-center relative overflow-hidden">
                    <span className="absolute top-2 left-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      {mode === 'edit' ? 'Original Image' : 'Input'}
                    </span>
                    {mode === 'edit' ? (
                        inputImage ? (
                             <div className="w-full h-full flex flex-col items-center justify-center">
                                <img src={inputImage.url} alt="Input" className="max-w-full max-h-full object-contain rounded-lg shadow-lg" />
                                <button onClick={triggerFileUpload} className="mt-4 text-sm text-primary hover:underline">Change Image</button>
                            </div>
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-lg p-4">
                                <UploadIcon className="w-10 h-10 text-slate-500 mb-3" />
                                <p className="text-text-secondary mb-4 text-center">Upload an image to start editing</p>
                                <button onClick={triggerFileUpload} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">Upload Image</button>
                                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/png, image/jpeg, image/webp" />
                            </div>
                        )
                    ) : <ImagePlaceholder />}
                </div>

                {/* Output/Generated Image */}
                <div className="bg-surface/50 rounded-xl p-4 flex flex-col items-center justify-center relative overflow-hidden">
                    <span className="absolute top-2 left-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      {mode === 'create' ? 'Generated Image' : 'Edited Image'}
                    </span>
                    {isLoading ? (
                        <div className="flex flex-col items-center">
                            <LoadingSpinner />
                            <p className="mt-4 text-text-secondary">Generating...</p>
                        </div>
                    ) : outputImage ? (
                        <div className="w-full h-full flex flex-col items-center justify-center">
                            <img src={`data:${outputImage.mimeType};base64,${outputImage.base64Image}`} alt="Generated" className="max-w-full max-h-full object-contain rounded-lg shadow-lg" />
                        </div>
                    ) : (
                        <ImagePlaceholder />
                    )}
                </div>
            </div>

            <div className="bg-surface/50 rounded-xl p-4 border border-slate-800">
                <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4">
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder={mode === 'create' ? 'A futuristic cityscape with flying cars at sunset...' : 'Add a pair of sunglasses to the person...'}
                        className="w-full bg-slate-800 text-text-primary p-3 rounded-md resize-none focus:ring-2 focus:ring-primary focus:outline-none transition-shadow"
                        rows={2}
                        disabled={isLoading}
                    />
                    <button onClick={handleGenerate} disabled={isLoading} className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center space-x-2 transition-all whitespace-nowrap shadow-lg hover:shadow-primary/50">
                        {isLoading ? <LoadingSpinner /> : <MagicWandIcon />}
                        <span className="font-semibold">{isLoading ? 'Working...' : 'Generate'}</span>
                    </button>
                </div>
                 {outputImage && !isLoading && (
                    <div className="flex justify-end mt-4">
                        <button 
                            onClick={() => downloadImage(outputImage.base64Image, outputImage.mimeType, `zf_image_expert_${Date.now()}.png`)}
                            className="bg-secondary hover:opacity-90 text-white font-bold py-2 px-6 rounded-lg transition-colors flex items-center space-x-2">
                            <DownloadIcon />
                            <span>Download</span>
                        </button>
                    </div>
                )}
            </div>
            
            {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-lg text-center font-medium animate-fade-in">{error}</div>}
        </div>
    );
};

// --- ICONS ---
const ImageIcon = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>;
const MagicWandIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M11.918 3.012a1 1 0 00-1.836.785l.133 1.066a1 1 0 01-.785 1.182l-1.066.133a1 1 0 00-.785 1.836l1.066.133a1 1 0 011.182.785l.133 1.066a1 1 0 001.836.785l.133-1.066a1 1 0 01.785-1.182l1.066-.133a1 1 0 00.785-1.836l-1.066-.133a1 1 0 01-1.182-.785l-.133-1.066zM4.918 9.012a1 1 0 00-1.836.785l.133 1.066a1 1 0 01-.785 1.182l-1.066.133a1 1 0 00-.785 1.836l1.066.133a1 1 0 011.182.785l.133 1.066a1 1 0 001.836.785l.133-1.066a1 1 0 01.785-1.182l1.066-.133a1 1 0 00.785-1.836l-1.066-.133a1 1 0 01-1.182-.785L4.918 9.012zM18.918 9.012a1 1 0 00-1.836.785l.133 1.066a1 1 0 01-.785 1.182l-1.066.133a1 1 0 00-.785 1.836l1.066.133a1 1 0 011.182.785l.133 1.066a1 1 0 001.836.785l.133-1.066a1 1 0 01.785-1.182l1.066-.133a1 1 0 00.785-1.836l-1.066-.133a1 1 0 01-1.182-.785L18.918 9.012z" /></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>;
const UploadIcon = ({className}: {className?: string}) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" /></svg>;

export default ImageStudio;