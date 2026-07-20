import { useState } from "react";
import LandingPage from "./components/LandingPage";
import CodeViewer from "./components/CodeViewer";
import { Monitor, FileCode, CheckCircle, Smartphone, Globe, Code } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<"preview" | "code">("preview");

  return (
    <div className="min-h-screen bg-[#050816] text-slate-200">
      
      {/* Dev Showcase Hub Banner */}
      <div className="sticky top-0 z-[2000] bg-[#070b1e]/95 border-b border-white/10 backdrop-blur-md px-6 py-3 shadow-lg select-none">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold text-white tracking-wide">SkillCraft Technology</h1>
                <span className="text-[9px] font-extrabold bg-sky-500/15 text-sky-400 border border-sky-400/25 px-1.5 py-0.5 rounded-full uppercase tracking-widest">TASK 1</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">Internship Project Showcase Hub</p>
            </div>
          </div>

          {/* Verification Indicators */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span className="text-[11px] text-slate-300 font-medium">Vanilla CSS/JS Generated</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-emerald-400" />
              <span className="text-[11px] text-slate-300 font-medium">Fully Responsive</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span className="text-[11px] text-slate-300 font-medium">Theme-adaptive Persistent</span>
            </div>
          </div>

          {/* Hub Tab Swapper */}
          <div className="flex bg-[#030612] p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setCurrentTab("preview")}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition duration-200 cursor-pointer ${
                currentTab === "preview"
                  ? "bg-sky-500 text-white shadow-md shadow-sky-500/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Interactive Preview</span>
            </button>
            <button
              onClick={() => setCurrentTab("code")}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition duration-200 cursor-pointer ${
                currentTab === "code"
                  ? "bg-sky-500 text-white shadow-md shadow-sky-500/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Inspect Vanilla Code</span>
            </button>
          </div>

        </div>
      </div>

      {/* Main Container Viewport */}
      <main className="w-full">
        {currentTab === "preview" ? (
          <div className="animate-in fade-in duration-500">
            <LandingPage />
          </div>
        ) : (
          <div className="py-12 animate-in fade-in duration-500">
            <div className="max-w-5xl mx-auto px-6 text-center mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-400 bg-sky-500/5 px-3 py-1 rounded-full border border-sky-400/10">Evaluator Workspace</span>
              <h2 className="text-2xl font-extrabold text-white mt-3">Vanilla Internship Code Files</h2>
              <p className="text-slate-400 text-xs mt-1.5 max-w-lg mx-auto">
                These are the matching vanilla source codes written inside the workspace folder <code>/Task1/</code>. Copy or download them to submit directly.
              </p>
            </div>
            <CodeViewer />
          </div>
        )}
      </main>

    </div>
  );
}
