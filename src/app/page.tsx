"use client";

import { useState } from "react";
import ImageUploader from "@/components/ImageUploader";
import ListingResults from "@/components/ListingResults";
import APlusContent from "@/components/APlusContent";
import { ListingData } from "@/types";

export default function Home() {
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [listings, setListings] = useState<ListingData | null>(null);
  const [error, setError] = useState<string>("");
  const [apiKey, setApiKey] = useState<string>("");

  const handleImagesSelected = (files: File[]) => {
    const newImages = [...images, ...files].slice(0, 6);
    setImages(newImages);

    const newPreviews = newImages.map((file) => URL.createObjectURL(file));
    setPreviews(newPreviews);
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    setImages(newImages);
    setPreviews(newPreviews);
  };

  const generateListings = async () => {
    if (images.length === 0) {
      setError("Please upload at least one product image");
      return;
    }
    if (!apiKey.trim()) {
      setError("Please enter your Google Gemini API key");
      return;
    }

    setLoading(true);
    setError("");
    setListings(null);

    try {
      const formData = new FormData();
      images.forEach((img) => formData.append("images", img));
      formData.append("apiKey", apiKey);

      const response = await fetch("/api/generate-listing", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate listings");
      }

      const data = await response.json();
      setListings(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Product Listing Generator
          </h1>
          <p className="text-lg text-purple-200">
            Upload product images and get AI-powered optimized listings for
            Amazon, Flipkart & Meesho
          </p>
        </div>

        {/* API Key Input */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <label className="block text-white font-medium mb-2">
              Google Gemini API Key (FREE)
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <p className="text-xs text-gray-400 mt-2">
              Your API key is used only for this request and is not stored.
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-300 hover:text-purple-200 ml-1 underline"
              >
                Get free API key here →
              </a>
            </p>
          </div>
        </div>

        {/* Image Upload Section */}
        <ImageUploader
          previews={previews}
          onImagesSelected={handleImagesSelected}
          onRemoveImage={removeImage}
          maxImages={6}
          currentCount={images.length}
        />

        {/* Generate Button */}
        <div className="text-center mt-8">
          <button
            onClick={generateListings}
            disabled={loading || images.length === 0}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg rounded-xl hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
          >
            {loading ? (
              <span className="flex items-center gap-3">
                <svg
                  className="animate-spin h-5 w-5"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Analyzing Images & Generating Listings...
              </span>
            ) : (
              "Generate Optimized Listings"
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="max-w-2xl mx-auto mt-6">
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 text-red-200 text-center">
              {error}
            </div>
          </div>
        )}

        {/* Results */}
        {listings && (
          <div className="mt-12 space-y-8">
            <ListingResults listings={listings} />
            <APlusContent aplusData={listings.aplusContent} />
          </div>
        )}
      </div>
    </main>
  );
}
