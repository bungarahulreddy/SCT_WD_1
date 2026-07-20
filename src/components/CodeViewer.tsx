import { useState } from "react";
import { FileCode, Copy, Check, Download, Info, Terminal, Settings } from "lucide-react";
import { vanillaIndexHTML, vanillaStyleCSS, vanillaScriptJS } from "../vanillaCode";

export default function CodeViewer() {
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html");
  const [copied, setCopied] = useState(false);

  const getCode = () => {
    switch (activeTab) {
      case "html": return vanillaIndexHTML;
      case "css": return vanillaStyleCSS;
      case "js": return vanillaScriptJS;
    }
  };

  const getFilename = () => {
    switch (activeTab) {
      case "html": return "index.html";
      case "css": return "style.css";
      case "js": return "script.js";
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getCode());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Could not copy text: ", err);
    }
  };

  const handleDownload = () => {
    const code = getCode();
    const filename = getFilename();
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    const files = [
      { name: "index.html", content: vanillaIndexHTML },
      { name: "style.css", content: vanillaStyleCSS },
      { name: "script.js", content: vanillaScriptJS }
    ];

    files.forEach(file => {
      const blob = new Blob([file.content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto my-12 px-4" id="code-hub">
      <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10">
        
        {/* Editor Top Toolbar */}
        <div className="bg-[#0b0f24] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm sm:text-base">Vanilla JS Internship Code Hub</h3>
              <p className="text-slate-400 text-xs font-medium">Task 1 Folder Structure Files</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownloadAll}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs flex items-center gap-2 transition shadow-lg shadow-indigo-600/25 active:scale-[0.98]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download All Task Files</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation & Controls */}
        <div className="bg-[#080b1b] px-4 pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between border-b border-white/5 gap-3">
          <div className="flex overflow-x-auto gap-1 no-scrollbar">
            <button
              onClick={() => setActiveTab("html")}
              className={`px-5 py-3 border-b-2 text-xs font-semibold flex items-center gap-2 transition duration-200 cursor-pointer whitespace-nowrap ${
                activeTab === "html"
                  ? "border-sky-400 text-sky-400 bg-white/[0.02]"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileCode className="w-4 h-4 text-orange-400" />
              <span>index.html</span>
            </button>
            <button
              onClick={() => setActiveTab("css")}
              className={`px-5 py-3 border-b-2 text-xs font-semibold flex items-center gap-2 transition duration-200 cursor-pointer whitespace-nowrap ${
                activeTab === "css"
                  ? "border-sky-400 text-sky-400 bg-white/[0.02]"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileCode className="w-4 h-4 text-blue-400" />
              <span>style.css</span>
            </button>
            <button
              onClick={() => setActiveTab("js")}
              className={`px-5 py-3 border-b-2 text-xs font-semibold flex items-center gap-2 transition duration-200 cursor-pointer whitespace-nowrap ${
                activeTab === "js"
                  ? "border-sky-400 text-sky-400 bg-white/[0.02]"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileCode className="w-4 h-4 text-yellow-400" />
              <span>script.js</span>
            </button>
          </div>

          <div className="flex items-center gap-2 pb-3 sm:pb-0 justify-end">
            <button
              onClick={handleCopy}
              className="p-2 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition duration-200 flex items-center gap-2 text-xs font-medium cursor-pointer"
              title="Copy Code to Clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
            <button
              onClick={handleDownload}
              className="p-2 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition duration-200 flex items-center gap-2 text-xs font-medium cursor-pointer"
              title="Download Current File"
            >
              <Download className="w-4 h-4" />
              <span>Download File</span>
            </button>
          </div>
        </div>

        {/* Code Content Box */}
        <div className="relative">
          <pre className="bg-[#03050c] p-6 text-slate-300 font-mono text-xs overflow-auto max-h-[500px] leading-relaxed scrollbar-thin select-all">
            <code>{getCode()}</code>
          </pre>
          <div className="absolute bottom-4 right-4 bg-[#0a0d20] border border-white/5 rounded-lg px-3 py-1.5 flex items-center gap-2 opacity-80 select-none">
            <Info className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-[10px] text-slate-400 font-medium">Read-only code editor. Press Copy or Download above.</span>
          </div>
        </div>

        {/* Code Description Footnote */}
        <div className="bg-[#080b1b] p-4 border-t border-white/10 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          <p className="text-[11px] text-slate-400 font-medium">
            Verified production-quality vanilla task files compiled exactly as requested in the workspace <code>/Task1/</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
