"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

interface ImageUploaderProps {
  previews: string[];
  onImagesSelected: (files: File[]) => void;
  onRemoveImage: (index: number) => void;
  maxImages: number;
  currentCount: number;
}

export default function ImageUploader({
  previews,
  onImagesSelected,
  onRemoveImage,
  maxImages,
  currentCount,
}: ImageUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const remaining = maxImages - currentCount;
      const filesToAdd = acceptedFiles.slice(0, remaining);
      if (filesToAdd.length > 0) {
        onImagesSelected(filesToAdd);
      }
    },
    [maxImages, currentCount, onImagesSelected]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp"],
    },
    maxFiles: maxImages - currentCount,
    disabled: currentCount >= maxImages,
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
        <h2 className="text-xl font-semibold text-white mb-4">
          Upload Product Images ({currentCount}/{maxImages})
        </h2>

        {/* Dropzone */}
        {currentCount < maxImages && (
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${
              isDragActive
                ? "border-purple-400 bg-purple-500/20"
                : "border-white/30 hover:border-purple-400 hover:bg-white/5"
            }`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center gap-3">
              <svg
                className="w-12 h-12 text-purple-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {isDragActive ? (
                <p className="text-purple-200 font-medium">
                  Drop images here...
                </p>
              ) : (
                <>
                  <p className="text-white font-medium">
                    Drag & drop product images here
                  </p>
                  <p className="text-gray-400 text-sm">
                    or click to browse (PNG, JPG, WEBP - Max {maxImages} images)
                  </p>
                </>
              )}
            </div>
          </div>
        )}

        {/* Preview Grid */}
        {previews.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
            {previews.map((preview, index) => (
              <div
                key={index}
                className="relative group rounded-xl overflow-hidden border border-white/20"
              >
                <img
                  src={preview}
                  alt={`Product ${index + 1}`}
                  className="w-full h-40 object-cover"
                />
                <button
                  onClick={() => onRemoveImage(index)}
                  className="absolute top-2 right-2 w-7 h-7 bg-red-500/80 hover:bg-red-600 rounded-full flex items-center justify-center text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  &times;
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs py-1 text-center">
                  Image {index + 1}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
