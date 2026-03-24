import { useRef, useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const MODELS = ["gpt-4o", "gpt-4.1", "gpt-5-mini", "gpt-5"];

export default function TextArea({
  value,
  onChange,
  onSubmit,
  placeholder = "How can I help you today?",
  maxHeight = 200,
  minHeight = 40,
  width = "700px",
}) {
  const textareaRef = useRef(null);
  const [model, setModel] = useState("gpt-4o");
  const [open, setOpen] = useState(false);

  const resize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  };

  useEffect(() => {
    resize();
  }, [value]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit?.();
    }
  };

  return (
    <div className="x-auto" style={{ width }}>
      <div
        className="flex flex-col bg-white border border-gray-300 rounded-2xl px-4 pt-4 pb-3"
        style={{ boxShadow: "0 2px 8px rgba(100, 120, 180, 0.12)" }}
      >
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onInput={resize}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full resize-none outline-none text-base text-gray-800 placeholder-gray-400 bg-transparent overflow-y-auto mb-2"
          style={{ maxHeight, minHeight }}
        />

        <div className="flex items-center justify-between">
          <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger asChild>
              <button
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg px-2 py-1.5 transition-colors"
              >
                <span>{model}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className={`transition-transform ${
                    open ? "rotate-180" : ""
                  }`}
                >
                  <path
                    d="M2.5 4.5L6 8l3.5-3.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="start"
              side="bottom"
              className="w-36 rounded-xl"
            >
              <DropdownMenuLabel className="text-sm text-gray-700">
                Select Model
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              <DropdownMenuGroup>
                {MODELS.map((m) => (
                  <DropdownMenuItem
                    key={m}
                    onClick={() => setModel(m)}
                    className="text-sm flex justify-between items-center cursor-pointer py-1.5"
                  >
                    {m}
                    {m === model && <span>✓</span>}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            onClick={onSubmit}
            disabled={!value?.trim()}
            className={`flex items-center justify-center w-10 h-10 rounded-full transition-all
              ${
                value?.trim()
                  ? "bg-gray-900 hover:bg-gray-700 text-white"
                  : "bg-gray-100 text-gray-300 cursor-not-allowed"
              }`}
            aria-label="Submit"
          >
            <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
              <path
                d="M7 11V3M3 7l4-4 4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}