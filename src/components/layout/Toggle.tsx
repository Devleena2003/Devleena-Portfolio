import { motion } from "framer-motion";
import { AppWindow, SquareTerminal } from "lucide-react";
import { useMode } from "../../context/Mode";
import { cn } from "../../lib/utils";

const OPTIONS = [
  { value: "gui", label: "GUI", icon: AppWindow },
  { value: "cli", label: "CLI", icon: SquareTerminal },
] as const;

const ModeToggle = () => {
  const { mode, toggleMode } = useMode();

  return (
    <div
      role="group"
      aria-label="Interface mode"
      className="flex rounded-md border border-line bg-surface p-[3px]"
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const selected = mode === value;
        return (
          <button
            key={value}
            type="button"
            data-mode={value}
            aria-pressed={selected}
            onClick={() => !selected && toggleMode()}
            className={cn(
              "relative flex h-8 items-center gap-1.5 rounded px-2 font-mono text-xs min-[380px]:px-2.5 sm:px-3 font-bold transition-colors",
              selected ? "text-bg" : "text-subtle hover:text-fg"
            )}
          >
            {selected && (
              <motion.span
                layoutId="mode-pill"
                className="absolute inset-0 rounded bg-fg"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            <Icon className="relative size-3.5 max-sm:hidden" aria-hidden />
            <span className="relative">{label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ModeToggle;
