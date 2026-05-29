"use client";

import { useState } from "react";
import { APlusData } from "@/types";

interface APlusContentProps {
  aplusData: APlusData;
}

export default function APlusContent({ aplusData }: APlusContentProps) {
  const [copiedField, setCopiedField] = useState("");

  if (!aplusData) return null;

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(""), 2000);
  };

  const layoutIcons: Record<string, string> = {
    banner: "&#x1F3AC;",
    comparison: "&#x2696;",
    "feature-highlight": "&#x2B50;",
    story: "&#x1F4D6;",
  };

  const layoutColors: Record<string, string> = {
    banner: "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
    comparison: "from-green-500/20 to-emerald-500/20 border-green-500/30",
    "feature-highlight":
      "from-amber-500/20 to-orange-500/20 border-amber-500/30",
    story: "from-purple-500/20 to-pink-500/20 border-purple-500/30",
  };

  const copyAllContent = () => {
    const allContent = `
A+ CONTENT / ENHANCED BRAND CONTENT
=====================================

BRAND STORY:
${aplusData.brandStory}

PRODUCT HIGHLIGHTS:
${aplusData.productHighlights.map((h, i) => `${i + 1}. ${h}`).join("\n")}

SECTIONS:
${aplusData.sections
  .map(
    (s, i) => `
--- Section ${i + 1}: ${s.heading} (Layout: ${s.layout}) ---
Content: ${s.content}
Image Suggestion: ${s.imageDescription}
`
  )
  .join("\n")}
    `.trim();

    copyToClipboard(allContent, "all-aplus");
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg">
                A+
              </span>
              A+ / Enhanced Brand Content
            </h2>
            <p className="text-purple-200 mt-1">
              Premium content sections for Amazon A+ and Flipkart Brand Story
            </p>
          </div>
          <button
            onClick={copyAllContent}
            className="px-4 py-2 bg-purple-500/30 hover:bg-purple-500/50 text-purple-200 rounded-xl transition-colors font-medium"
          >
            {copiedField === "all-aplus" ? "Copied All!" : "Copy All A+ Content"}
          </button>
        </div>

        {/* Brand Story */}
        <div className="mb-8 p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-white">Brand Story</h3>
            <button
              onClick={() => copyToClipboard(aplusData.brandStory, "brand-story")}
              className="text-sm px-3 py-1 bg-purple-500/30 hover:bg-purple-500/50 text-purple-200 rounded-lg transition-colors"
            >
              {copiedField === "brand-story" ? "Copied!" : "Copy"}
            </button>
          </div>
          <p className="text-gray-200 leading-relaxed">{aplusData.brandStory}</p>
        </div>

        {/* Product Highlights */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-white">
              Product Highlights
            </h3>
            <button
              onClick={() =>
                copyToClipboard(
                  aplusData.productHighlights.join("\n"),
                  "highlights"
                )
              }
              className="text-sm px-3 py-1 bg-purple-500/30 hover:bg-purple-500/50 text-purple-200 rounded-lg transition-colors"
            >
              {copiedField === "highlights" ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {aplusData.productHighlights.map((highlight, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-white/5 rounded-lg p-3"
              >
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center text-purple-300 text-sm font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="text-gray-200 text-sm">{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* A+ Sections */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Content Sections ({aplusData.sections.length})
          </h3>
          <div className="space-y-4">
            {aplusData.sections.map((section, i) => (
              <div
                key={i}
                className={`p-6 rounded-xl border bg-gradient-to-r ${
                  layoutColors[section.layout] || layoutColors["story"]
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/10 text-gray-300 uppercase">
                        {section.layout}
                      </span>
                      <span className="text-xs text-gray-400">
                        Section {i + 1}
                      </span>
                    </div>
                    <h4 className="text-white font-semibold text-lg">
                      {section.heading}
                    </h4>
                  </div>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        `${section.heading}\n\n${section.content}\n\nImage: ${section.imageDescription}`,
                        `section-${i}`
                      )
                    }
                    className="text-sm px-3 py-1 bg-white/10 hover:bg-white/20 text-gray-300 rounded-lg transition-colors shrink-0"
                  >
                    {copiedField === `section-${i}` ? "Copied!" : "Copy"}
                  </button>
                </div>
                <p className="text-gray-200 mb-4 leading-relaxed">
                  {section.content}
                </p>
                <div className="flex items-start gap-2 p-3 bg-black/20 rounded-lg">
                  <svg
                    className="w-5 h-5 text-gray-400 shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-gray-400 text-sm">
                    <strong className="text-gray-300">Image suggestion:</strong>{" "}
                    {section.imageDescription}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
