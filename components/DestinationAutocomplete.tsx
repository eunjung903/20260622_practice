"use client";

import { useState, useRef, useEffect } from "react";
import { searchDestinations, Destination } from "@/lib/destinations";

interface DestinationAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export default function DestinationAutocomplete({
  value,
  onChange,
  required,
}: DestinationAutocompleteProps) {
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<Destination[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const updateSuggestions = (query: string) => {
    const results = searchDestinations(query);
    setSuggestions(results);
    setActiveIndex(-1);
    setOpen(results.length > 0);
  };

  const selectDestination = (dest: Destination) => {
    onChange(dest.name);
    setOpen(false);
    setActiveIndex(-1);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    onChange(query);
    updateSuggestions(query);
  };

  const handleFocus = () => {
    updateSuggestions(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open || suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i < suggestions.length - 1 ? i + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i > 0 ? i - 1 : suggestions.length - 1));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      selectDestination(suggestions[activeIndex]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleInputChange}
        onFocus={handleFocus}
        onKeyDown={handleKeyDown}
        placeholder="예: 제주도, 오사카, 파리"
        required={required}
        autoComplete="off"
        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-travel-500 focus:ring-2 focus:ring-travel-100"
      />

      {open && suggestions.length > 0 && (
        <ul className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
          {suggestions.map((dest, index) => (
            <li key={dest.name}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  selectDestination(dest);
                }}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition ${
                  index === activeIndex
                    ? "bg-travel-50 text-travel-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span className="font-medium">{dest.name}</span>
                <span className="text-xs text-slate-400">
                  {dest.region}, {dest.country}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
