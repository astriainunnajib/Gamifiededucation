import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { WebswapDesktop } from "./components/webswap-desktop";
import { WebswapMobile } from "./components/webswap-mobile";
import { StoreProvider } from "./store";
import { ToastViewport } from "./components/toast-viewport";

export default function App() {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");

  return (
    <StoreProvider>
      <div className="min-h-screen w-full bg-[#e8f3e3]">
        <ToastViewport />
        <div className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-emerald-100 px-6 py-3 flex items-center justify-between">
          <div className="text-emerald-900" style={{ fontSize: 14, fontWeight: 700 }}>WEBSWAP — Preview</div>
          <div className="flex items-center gap-1 bg-emerald-50 rounded-full p-1 border border-emerald-100">
            <button
              onClick={() => setView("desktop")}
              className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all ${view === "desktop" ? "bg-emerald-500 text-white shadow" : "text-emerald-700"}`}
              style={{ fontSize: 12 }}
            >
              <Monitor size={14} /> Desktop 1440px
            </button>
            <button
              onClick={() => setView("mobile")}
              className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all ${view === "mobile" ? "bg-emerald-500 text-white shadow" : "text-emerald-700"}`}
              style={{ fontSize: 12 }}
            >
              <Smartphone size={14} /> Mobile 393px
            </button>
          </div>
        </div>

        {view === "desktop" ? (
          <div className="w-full overflow-x-auto">
            <div className="min-w-[1440px]">
              <WebswapDesktop />
            </div>
          </div>
        ) : (
          <div className="w-full grid place-items-center py-10">
            <WebswapMobile />
          </div>
        )}
      </div>
    </StoreProvider>
  );
}
