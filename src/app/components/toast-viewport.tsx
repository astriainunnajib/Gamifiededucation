import { AnimatePresence, motion } from "motion/react";
import { useStore } from "../store";

export function ToastViewport() {
  const { toasts } = useStore();
  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className={`px-4 py-2.5 rounded-2xl shadow-lg border ${
              t.type === "success" ? "bg-emerald-500 text-white border-emerald-600" : "bg-amber-500 text-white border-amber-600"
            }`}
            style={{ fontSize: 13, fontWeight: 600 }}
          >
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
