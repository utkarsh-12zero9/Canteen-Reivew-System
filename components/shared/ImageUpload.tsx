'use client';

import React, { useState, useRef } from 'react';
import { fileToBase64, validateImageFile } from '@/lib/utils';
import Button from './Button';

interface ImageUploadProps {
    onUpload: (images: string[]) => void;
    maxImages?: number;
    currentImages?: string[];
    required?: boolean;
}

export default function ImageUpload({
    onUpload,
    maxImages = 5,
    currentImages = [],
    required = false,
}: ImageUploadProps) {
    const [images, setImages] = useState<string[]>(currentImages);
    const [previews, setPreviews] = useState<string[]>(currentImages);
    const [error, setError] = useState<string>('');
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        setError('');

        if (files.length + images.length > maxImages) {
            setError(`Maximum ${maxImages} images allowed`);
            return;
        }

        setIsUploading(true);

        try {
            const newPreviews: string[] = [];
            const newImages: string[] = [];

            for (const file of files) {
                const validation = validateImageFile(file);
                if (!validation.valid) {
                    setError(validation.error || 'Invalid file');
                    continue;
                }

                const base64 = await fileToBase64(file);
                newPreviews.push(base64);
                newImages.push(base64);
            }

            const updatedPreviews = [...previews, ...newPreviews];
            const updatedImages = [...images, ...newImages];

            setPreviews(updatedPreviews);
            setImages(updatedImages);
            onUpload(updatedImages);
        } catch (err) {
            setError('Failed to process images');
        } finally {
            setIsUploading(false);
        }
    };

    const removeImage = (index: number) => {
        const updatedPreviews = previews.filter((_, i) => i !== index);
        const updatedImages = images.filter((_, i) => i !== index);
        setPreviews(updatedPreviews);
        setImages(updatedImages);
        onUpload(updatedImages);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                />
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading || images.length >= maxImages}
                >
                    {isUploading ? 'Processing...' : 'Choose Images'}
                </Button>
                <span className="text-sm text-gray-600">
                    {images.length} / {maxImages} images
                    {required && images.length === 0 && (
                        <span className="text-red-600 ml-1">*Required</span>
                    )}
                </span>
            </div>

            {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">{error}</p>
                </div>
            )}

            {previews.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {previews.map((preview, index) => (
                        <div key={index} className="relative group">
                            <img
                                src={preview}
                                alt={`Preview ${index + 1}`}
                                className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
                            />
                            <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
