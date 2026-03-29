"use client";

import { useState } from "react";
import { generateText } from "ai";
import { deepseek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return deepseek("deepseek-chat");
}

type TargetAudience = "legislator" | "constituent" | "journalist" | "lawyer";

export default function LegislativeBriefPage() {
  const [billTitle, setBillTitle] = useState("");
  const [billText, setBillText] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [targetAudience, setTargetAudience] = useState<TargetAudience>("legislator");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!billText.trim()) {
      setError("Please provide bill text or description.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const { text } = await generateText({
        model: getDeepSeekClient(),
        prompt: `You are an expert legislative policy analyst. Analyze the following bill and produce a comprehensive legislative brief.

BILL TITLE: ${billTitle || "Untitled Bill"}
JURISDICTION: ${jurisdiction || "Federal/General"}
TARGET AUDIENCE: ${targetAudience}
BILL TEXT/DESCRIPTION:
${billText}

Please produce a detailed legislative analysis brief with ALL of the following sections:

## 1. PLAIN-LANGUAGE SUMMARY
- 1-page plain language summary suitable for ${targetAudience}
- 5-page detailed summary

## 2. STAKEHOLDER IMPACT ANALYSIS
- Who wins and who loses from this legislation
- Stakeholder impact matrix (group × impact type × magnitude)

## 3. SECTION-BY-SECTION LEGAL INTERPRETATION
- Break down key sections and their legal meaning
- Identify definitions, operative provisions, and enforcement mechanisms

## 4. COMPARISON TO EXISTING LAW
- Does this conflict with or complement existing statutes?
- Preemption issues
- Federalism implications

## 5. CONSTITUTIONAL CONCERNS
- Flag any potential constitutional issues
- Due process, equal protection, commerce clause, First Amendment concerns
- Standing and justiciability issues

## 6. FISCAL IMPACT ESTIMATE
- Direct costs and savings
- Implementation costs
- Economic effects

## 7. PROS AND CONS BRIEF
- Strongest arguments in favor
- Strongest arguments against
- Neutral analysis

## 8. RECOMMENDED AMENDMENTS
- Specific amendment language where appropriate
- Ways to strengthen or fix problem areas

## 9. TALKING POINTS
- For proponents (3-5 key talking points)
- For opponents (3-5 key talking points)

Be thorough, precise, and objective. Use proper legislative and legal terminology.`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred generating the brief.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">Legislative Bill Summary & Impact Analyzer</h1>
          </div>
          <p className="text-gray-400 text-sm">Feed in a bill and get a comprehensive policy analysis brief — plain language summaries, stakeholder impacts, constitutional concerns, and more.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Bill Title & Number</label>
              <input
                type="text"
                value={billTitle}
                onChange={(e) => setBillTitle(e.target.value)}
                placeholder="e.g., H.R. 1234 — Infrastructure Investment Act"
                className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">State/Jurisdiction</label>
              <input
                type="text"
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value)}
                placeholder="e.g., Federal, California, New York"
                className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Target Audience</label>
            <select
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value as TargetAudience)}
              className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
            >
              <option value="legislator">Legislator</option>
              <option value="constituent">Constituent / Citizen</option>
              <option value="journalist">Journalist</option>
              <option value="lawyer">Lawyer / Legal Professional</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Full Bill Text or Detailed Description <span className="text-red-400">*</span></label>
            <textarea
              value={billText}
              onChange={(e) => setBillText(e.target.value)}
              placeholder="Paste the full bill text, or provide a detailed description of the bill's provisions, intent, and scope..."
              rows={12}
              className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm"
              required
            />
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-500/40 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Generating Legislative Brief...
              </span>
            ) : "Generate Legislative Brief"}
          </button>
        </form>

        {/* Output */}
        {output && (
          <div className="bg-[#0f0f1a] border border-purple-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-purple-300">Legislative Analysis Brief</h2>
              <button
                onClick={() => navigator.clipboard.writeText(output)}
                className="text-sm text-purple-400 hover:text-purple-300 border border-purple-500/30 px-3 py-1 rounded-lg transition-colors"
              >
                Copy
              </button>
            </div>
            <div className="prose prose-invert prose-purple max-w-none">
              <pre className="whitespace-pre-wrap text-sm text-gray-200 font-mono leading-relaxed bg-transparent p-0 m-0">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
