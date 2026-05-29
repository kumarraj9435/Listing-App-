"use client";

import { useState } from "react";
import { ListingData, PlatformListing } from "@/types";

interface ListingResultsProps {
  listings: ListingData;
}

export default function ListingResults({ listings }: ListingResultsProps) {
  const [activeTab, setActiveTab] = useState<string>("Amazon");
  const [copiedField, setCopiedField] = useState<string>("");

  const platformColors: Record<string, string> = {
    Amazon: "from-orange-500 to-yellow-500",
    Flipkart: "from-blue-500 to-blue-700",
    Meesho: "from-pink-500 to-rose-600",
  };

  const platformIcons: Record<string, string> = {
    Amazon: "A",
    Flipkart: "F",
    Meesho: "M",
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(""), 2000);
  };

  const activeListing = listings.platforms.find(
    (p) => p.platform === activeTab
  );

  return (
    <div className="max-w-6xl mx-auto">
      {/* Product Info Header */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">
          {listings.productName}
        </h2>
        <p className="text-purple-200">
          Category: {listings.productCategory}
        </p>

        {/* Competitor Insights */}
        {listings.competitorInsights && listings.competitorInsights.length > 0 && (
          <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
            <h3 className="text-yellow-300 font-semibold mb-2 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Competitor Insights
            </h3>
            <ul className="space-y-1">
              {listings.competitorInsights.map((insight, i) => (
                <li key={i} className="text-yellow-100/80 text-sm flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">&#8226;</span>
                  {insight}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Platform Tabs */}
      <div className="flex gap-3 mb-6">
        {listings.platforms.map((platform) => (
          <button
            key={platform.platform}
            onClick={() => setActiveTab(platform.platform)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === platform.platform
                ? `bg-gradient-to-r ${platformColors[platform.platform]} text-white shadow-lg`
                : "bg-white/10 text-gray-300 hover:bg-white/20"
            }`}
          >
            <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
              {platformIcons[platform.platform]}
            </span>
            {platform.platform}
          </button>
        ))}
      </div>

      {/* Active Platform Listing */}
      {activeListing && (
        <div className="space-y-6">
          {/* Title */}
          <ListingSection
            label="Title"
            content={activeListing.title}
            onCopy={() => copyToClipboard(activeListing.title, "title")}
            copied={copiedField === "title"}
            charCount={activeListing.title.length}
            maxChars={
              activeTab === "Amazon" ? 200 : activeTab === "Flipkart" ? 140 : 100
            }
          />

          {/* Bullet Points */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">
                Bullet Points / Key Features
              </h3>
              <button
                onClick={() =>
                  copyToClipboard(
                    activeListing.bulletPoints.join("\n"),
                    "bullets"
                  )
                }
                className="text-sm px-3 py-1 bg-purple-500/30 hover:bg-purple-500/50 text-purple-200 rounded-lg transition-colors"
              >
                {copiedField === "bullets" ? "Copied!" : "Copy All"}
              </button>
            </div>
            <ul className="space-y-3">
              {activeListing.bulletPoints.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-gray-200 bg-white/5 rounded-lg p-3"
                >
                  <span className="w-6 h-6 rounded-full bg-purple-500/30 flex items-center justify-center text-xs text-purple-300 shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Description */}
          <ListingSection
            label="Product Description"
            content={activeListing.description}
            onCopy={() =>
              copyToClipboard(activeListing.description, "description")
            }
            copied={copiedField === "description"}
            multiline
          />

          {/* Keywords */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">
                Keywords ({activeListing.keywords.length})
              </h3>
              <button
                onClick={() =>
                  copyToClipboard(
                    activeListing.keywords.join(", "),
                    "keywords"
                  )
                }
                className="text-sm px-3 py-1 bg-purple-500/30 hover:bg-purple-500/50 text-purple-200 rounded-lg transition-colors"
              >
                {copiedField === "keywords" ? "Copied!" : "Copy All"}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {activeListing.keywords.map((keyword, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-sm text-purple-200"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          {/* Search Terms */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">
                Backend Search Terms
              </h3>
              <button
                onClick={() =>
                  copyToClipboard(
                    activeListing.searchTerms.join(", "),
                    "searchTerms"
                  )
                }
                className="text-sm px-3 py-1 bg-purple-500/30 hover:bg-purple-500/50 text-purple-200 rounded-lg transition-colors"
              >
                {copiedField === "searchTerms" ? "Copied!" : "Copy All"}
              </button>
            </div>
            <p className="text-gray-300 text-sm bg-white/5 rounded-lg p-3">
              {activeListing.searchTerms.join(", ")}
            </p>
          </div>

          {/* Category */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-3">
              <span className="text-gray-400 font-medium">
                Suggested Category:
              </span>
              <span className="text-white">{activeListing.category}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper component for sections with copy
function ListingSection({
  label,
  content,
  onCopy,
  copied,
  charCount,
  maxChars,
  multiline,
}: {
  label: string;
  content: string;
  onCopy: () => void;
  copied: boolean;
  charCount?: number;
  maxChars?: number;
  multiline?: boolean;
}) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-white">{label}</h3>
          {charCount !== undefined && maxChars && (
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${
                charCount <= maxChars
                  ? "bg-green-500/20 text-green-300"
                  : "bg-red-500/20 text-red-300"
              }`}
            >
              {charCount}/{maxChars} chars
            </span>
          )}
        </div>
        <button
          onClick={onCopy}
          className="text-sm px-3 py-1 bg-purple-500/30 hover:bg-purple-500/50 text-purple-200 rounded-lg transition-colors"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <p
        className={`text-gray-200 bg-white/5 rounded-lg p-4 ${
          multiline ? "whitespace-pre-wrap" : ""
        }`}
      >
        {content}
      </p>
    </div>
  );
}
