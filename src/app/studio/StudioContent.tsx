"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { BookOpen, Copy, Download, ExternalLink, LayoutTemplate, LoaderCircle, Play, Sparkles } from "lucide-react";

const workflows = [
  { id: "strategy", name: "Strategy brief", description: "Turn a complex challenge into a decision-ready brief.", agent: "Producer → Research → Delivery" },
  { id: "research", name: "Evidence synthesis", description: "Compare signals, sources and assumptions before action.", agent: "Research intelligence" },
  { id: "creative", name: "Creative direction", description: "Build a visual direction from M2 brand and project references.", agent: "Design systems" },
  { id: "product", name: "Product blueprint", description: "Shape a digital product from user need to delivery plan.", agent: "Product + engineering" },
];

const assets = [
  { name: "Smart School dashboard", path: "/images/smart-school-dashboard.png" },
  { name: "VPN dashboard", path: "/images/vpn-dashboard.png" },
  { name: "EPD architecture", path: "/images/epd-architecture.png" },
  { name: "Election infographic", path: "/images/election-infographic.png" },
  { name: "M2 hero visual", path: "/images/hero-bg.png" },
  { name: "Founder portrait", path: "/images/founder-portrait.png" },
];

const providers = [
  ["GPT-4", "Reasoning + drafting", "Cloud"],
  ["Claude", "Long-form synthesis", "Cloud"],
  ["Gemini", "Multimodal analysis", "Cloud"],
  ["Ollama", "Private local models", "Local"],
];

const googleTools = [
  {
    name: "Google Stitch",
    capability: "Generate interface concepts from a structured product brief.",
    url: "https://stitch.withgoogle.com/",
    icon: LayoutTemplate,
  },
  {
    name: "Google NotebookLM",
    capability: "Ground synthesis in uploaded M2 reports, PDFs and source notes.",
    url: "https://notebooklm.google.com/",
    icon: BookOpen,
  },
];

const ollamaUrl = process.env.NEXT_PUBLIC_OLLAMA_URL ?? "http://127.0.0.1:11434";

export default function StudioContent() {
  const [workflow, setWorkflow] = useState(workflows[0]);
  const [selectedAssets, setSelectedAssets] = useState<string[]>(assets.slice(0, 3).map((asset) => asset.path));
  const [copied, setCopied] = useState(false);
  const [modelOutput, setModelOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [modelError, setModelError] = useState("");
  const [handoffStatus, setHandoffStatus] = useState("");

  const prompt = useMemo(
    () =>
      `You are the M2 ${workflow.agent} team.\n\nObjective: ${workflow.description}\n\nUse these approved M2 references:\n${selectedAssets.map((path) => `- ${assets.find((asset) => asset.path === path)?.name}`).join("\n")}\n\nProduce a concise, evidence-aware output. Separate verified facts, assumptions, open questions, and next actions. Preserve M2's Obsidian, gold and editorial design language.`,
    [selectedAssets, workflow],
  );

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const downloadPrompt = () => {
    const blob = new Blob([prompt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `m2-${workflow.id}-brief.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handoffToGoogleTool = async (tool: (typeof googleTools)[number]) => {
    const handoff = `${prompt}\n\nM2 handoff note:\nUse only the sources and assets the user uploads to ${tool.name}. Label generated ideas as proposals, not verified M2 facts.`;
    window.open(tool.url, "_blank", "noopener,noreferrer");
    await navigator.clipboard.writeText(handoff);
    setHandoffStatus(`${tool.name} opened. The M2 handoff brief is copied — paste it into the new workspace.`);
    window.setTimeout(() => setHandoffStatus(""), 6000);
  };

  const runLocalModel = async () => {
    setIsRunning(true);
    setModelError("");
    try {
      if (window.location.protocol === "https:" && ollamaUrl.startsWith("http://")) {
        throw new Error("This deployment cannot call an insecure local model from HTTPS. Configure NEXT_PUBLIC_OLLAMA_URL with an HTTPS proxy.");
      }
      const response = await fetch(`${ollamaUrl}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "qwen2.5:0.5b", prompt, stream: false }),
      });
      if (!response.ok) throw new Error(`Ollama returned HTTP ${response.status}`);
      const result = (await response.json()) as { response?: string };
      if (!result.response) throw new Error("Ollama returned no response.");
      setModelOutput(result.response);
    } catch (error) {
      setModelError(error instanceof Error ? error.message : "Local model request failed.");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-[80vh] bg-m2-obsidian px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-telemetry">M2 / working studio / local-first</p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl">A clearer way to start the work.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/55">Assemble a working brief from M2’s methods, references and visual library. Run it locally or hand it to the tools your team already uses.</p>
          </div>
          <div className="flex items-center gap-3 border border-m2-gold/30 bg-m2-gold/5 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-m2-gold"><Sparkles size={15} /> Orchestration ready</div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <section className="border border-white/10 bg-[#0d1012] p-5">
              <p className="text-telemetry">01 / Choose a starting point</p>
              <div className="mt-5 space-y-2">
                {workflows.map((item) => (
                  <button key={item.id} type="button" onClick={() => setWorkflow(item)} className={`w-full border p-4 text-left transition ${workflow.id === item.id ? "border-m2-gold bg-m2-gold/10" : "border-white/10 hover:border-white/30"}`}>
                    <span className="flex items-center justify-between text-sm font-semibold">{item.name}<span className="font-mono text-[9px] uppercase tracking-widest text-m2-gold">{item.agent}</span></span>
                    <span className="mt-2 block text-xs leading-5 text-white/45">{item.description}</span>
                  </button>
                ))}
              </div>
            </section>
            <section className="border border-white/10 bg-[#0d1012] p-5">
              <p className="text-telemetry">02 / Available tools</p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {providers.map(([name, capability, type]) => <div key={name} className="border border-white/10 p-3"><p className="text-sm font-semibold">{name}</p><p className="mt-1 text-[11px] text-white/45">{capability}</p><p className="mt-3 font-mono text-[9px] uppercase tracking-widest text-m2-gold">{type} / adapter</p></div>)}
              </div>
              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-m2-gold">Google research + prototyping bridge</p>
                <div className="mt-3 space-y-2">
                  {googleTools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <button key={tool.name} type="button" onClick={() => void handoffToGoogleTool(tool)} className="flex w-full items-center gap-3 border border-white/10 p-3 text-left transition hover:border-m2-gold/60">
                        <Icon size={16} className="shrink-0 text-m2-gold" />
                        <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{tool.name}</span><span className="mt-1 block text-[11px] leading-4 text-white/45">{tool.capability}</span></span>
                        <ExternalLink size={14} className="shrink-0 text-white/35" />
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-[10px] leading-4 text-white/35">This bridge opens the official Google workspace and copies a structured handoff. Sign-in and source upload remain under your Google account.</p>
              </div>
            </section>
          </div>

          <section className="border border-white/10 bg-[#0d1012] p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4"><div><p className="text-telemetry">03 / Reference library</p><p className="mt-2 text-sm text-white/45">Select the media and mockups this run can see.</p></div><span className="font-mono text-xs text-white/40">{selectedAssets.length} / {assets.length}</span></div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {assets.map((asset) => { const selected = selectedAssets.includes(asset.path); return <button key={asset.path} type="button" aria-pressed={selected} onClick={() => setSelectedAssets((current) => selected ? current.filter((path) => path !== asset.path) : [...current, asset.path])} className={`group border text-left transition ${selected ? "border-m2-gold" : "border-white/10 opacity-60 hover:opacity-100"}`}><Image src={asset.path} alt="" width={320} height={160} className="h-24 w-full object-cover grayscale transition group-hover:grayscale-0" /><span className="block p-3 text-xs font-semibold">{asset.name}</span></button>; })}
            </div>
            <div className="mt-8 border border-m2-gold/30 bg-black/30 p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-m2-gold">Generated run brief</p>
                <div className="flex gap-2">
                  <button type="button" onClick={runLocalModel} disabled={isRunning} className="inline-flex items-center gap-2 border border-m2-gold/60 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-m2-gold transition hover:bg-m2-gold hover:text-m2-obsidian disabled:cursor-wait disabled:opacity-60">
                    {isRunning ? <LoaderCircle size={14} className="animate-spin" /> : <Play size={14} />} Run local model
                  </button>
                  <button type="button" onClick={copyPrompt} aria-label="Copy generated brief" className="border border-white/15 p-2 text-white/60 hover:text-white"><Copy size={15} /></button>
                  <button type="button" onClick={downloadPrompt} aria-label="Download generated brief" className="border border-white/15 p-2 text-white/60 hover:text-white"><Download size={15} /></button>
                </div>
              </div>
              <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap font-mono text-xs leading-6 text-white/60">{prompt}</pre>
              {copied && <p role="status" className="mt-3 text-xs text-m2-gold">Copied to clipboard.</p>}
              {handoffStatus && <p role="status" className="mt-3 border border-m2-gold/20 bg-m2-gold/5 p-3 text-xs leading-5 text-m2-gold">{handoffStatus}</p>}
              {modelError && <p role="alert" className="mt-4 border border-red-400/30 bg-red-400/5 p-3 text-xs leading-5 text-red-200">{modelError} Start Ollama locally or use your deployed server adapter.</p>}
              {modelOutput && <div className="mt-5 border-t border-white/10 pt-4"><p className="font-mono text-[10px] uppercase tracking-widest text-m2-gold">Local model output / qwen2.5:0.5b</p><p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-white/70">{modelOutput}</p></div>}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
