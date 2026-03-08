"use client";

import { ChevronDown } from "lucide-react";

interface FilterBarProps {
  totalResults: number;
  similarResults: number;
  laneRate: { rate: number; perMile: number };
  triHaul: number;
}

const filters = [
  "LOAD REQUIREMENTS",
  "SEARCH BACK - 24 HRS",
  "COMPANY",
  "PRIVATE LOADS",
  "BOOK/BID",
];

export default function FilterBar({
  totalResults,
  similarResults,
  laneRate,
  triHaul,
}: FilterBarProps) {
  return (
    <div className="bg-white border-b border-[#E5E7EB]">
      {/* Filter Buttons */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-[#E5E7EB]">
        {filters.map((filter) => (
          <button
            key={filter}
            className="flex items-center gap-1 px-3 py-1.5 border border-[#D1D5DB] rounded text-[11px] font-semibold text-[#374151] hover:bg-[#F9FAFB] transition-colors uppercase tracking-wide"
          >
            {filter}
            <ChevronDown size={12} />
          </button>
        ))}
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-lg font-bold text-[#1F2937]">
              {totalResults} Results
            </span>
            <div className="text-xs text-[#6B7280]">
              +{similarResults} Similar Results
            </div>
          </div>
          <button className="flex items-center gap-1 text-xs text-[#1F2937]">
            Sort by{" "}
            <span className="font-semibold">
              Age - Newest
            </span>
            <ChevronDown size={12} />
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="text-[#6B7280]">
            <span className="font-medium">$</span> LANE RATE:{" "}
            <span className="font-bold text-[#1F2937]">
              ${laneRate.rate.toLocaleString()} (${laneRate.perMile.toFixed(2)}
              /MI)
            </span>
          </span>
          <span className="text-[#2563EB] font-semibold">
            ≡ TRI-HAUL: +${triHaul.toLocaleString()}
          </span>
          <button className="text-[#6B7280] hover:text-[#1F2937] font-medium uppercase tracking-wide">
            /\ Market Conditions
          </button>
          <button className="text-[#6B7280] hover:text-[#1F2937] font-medium uppercase tracking-wide">
            /\ Lanemakers
          </button>
        </div>
      </div>
    </div>
  );
}
