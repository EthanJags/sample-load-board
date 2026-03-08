"use client";

import { useState } from "react";
import {
  Search,
  BellOff,
  X,
  Plus,
  ArrowRightLeft,
  Calendar,
} from "lucide-react";

export default function SearchBar() {
  const [origin, setOrigin] = useState("Dallas, TX");
  const [destination, setDestination] = useState("Georgia, AL");
  const [dhO, setDhO] = useState("150");
  const [dhD, setDhD] = useState("150");
  const [equipment, setEquipment] = useState("Vans (Standard)");
  const [dateRange, setDateRange] = useState("6/13/2023 – 6/13/2023");

  return (
    <div className="bg-white border-b border-[#E5E7EB]">
      {/* Search Tab */}
      <div className="flex items-center gap-2 px-4 pt-2">
        <div className="flex items-center gap-2 bg-white border border-[#E5E7EB] rounded-t px-3 py-1.5 text-xs">
          <span className="font-medium text-[#1F2937]">Dallas, TX</span>
          <span className="text-[#9CA3AF]">→</span>
          <span className="font-medium text-[#1F2937]">Georgia, AL</span>
          <button className="text-[#9CA3AF] hover:text-[#6B7280] ml-1">
            <BellOff size={13} />
          </button>
          <button className="text-[#9CA3AF] hover:text-[#6B7280]">
            <X size={13} />
          </button>
        </div>
        <button className="w-7 h-7 rounded bg-[#2563EB] text-white flex items-center justify-center hover:bg-[#1D4ED8] transition-colors">
          <Plus size={15} />
        </button>
      </div>

      {/* Search Fields */}
      <div className="flex items-end gap-2 px-4 py-3">
        {/* Origin */}
        <div className="flex-1 min-w-[160px]">
          <label className="block text-[10px] text-[#6B7280] mb-1 uppercase tracking-wide">
            Origin
          </label>
          <input
            type="text"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="w-full border border-[#D1D5DB] rounded px-2.5 py-1.5 text-sm text-[#1F2937] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
          />
        </div>

        {/* DH-O */}
        <div className="w-[70px]">
          <label className="block text-[10px] text-[#6B7280] mb-1 uppercase tracking-wide">
            DH-O
          </label>
          <input
            type="text"
            value={dhO}
            onChange={(e) => setDhO(e.target.value)}
            className="w-full border border-[#D1D5DB] rounded px-2.5 py-1.5 text-sm text-[#1F2937] text-center focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
          />
        </div>

        {/* Swap */}
        <button className="w-8 h-8 flex items-center justify-center text-[#6B7280] hover:text-[#2563EB] transition-colors mb-0.5">
          <ArrowRightLeft size={16} />
        </button>

        {/* Destination */}
        <div className="flex-1 min-w-[160px]">
          <label className="block text-[10px] text-[#6B7280] mb-1 uppercase tracking-wide">
            Destination
          </label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full border border-[#D1D5DB] rounded px-2.5 py-1.5 text-sm text-[#1F2937] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
          />
        </div>

        {/* DH-D */}
        <div className="w-[70px]">
          <label className="block text-[10px] text-[#6B7280] mb-1 uppercase tracking-wide">
            DH-D
          </label>
          <input
            type="text"
            value={dhD}
            onChange={(e) => setDhD(e.target.value)}
            className="w-full border border-[#D1D5DB] rounded px-2.5 py-1.5 text-sm text-[#1F2937] text-center focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
          />
        </div>

        {/* Equipment Type */}
        <div className="flex-1 min-w-[160px]">
          <label className="block text-[10px] text-[#6B7280] mb-1 uppercase tracking-wide">
            Equipment Type*
          </label>
          <select
            value={equipment}
            onChange={(e) => setEquipment(e.target.value)}
            className="w-full border border-[#D1D5DB] rounded px-2.5 py-1.5 text-sm text-[#1F2937] bg-white focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] appearance-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 8px center",
            }}
          >
            <option>Vans (Standard)</option>
            <option>Reefer</option>
            <option>Flatbed</option>
            <option>Step Deck</option>
            <option>Power Only</option>
          </select>
        </div>

        {/* Date Range */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] text-[#6B7280] mb-1 uppercase tracking-wide">
            Date Range*
          </label>
          <div className="relative">
            <input
              type="text"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full border border-[#D1D5DB] rounded px-2.5 py-1.5 text-sm text-[#1F2937] pr-8 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
            />
            <Calendar
              size={14}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280]"
            />
          </div>
        </div>

        {/* Search Button */}
        <button className="w-10 h-[34px] rounded bg-[#2563EB] text-white flex items-center justify-center hover:bg-[#1D4ED8] transition-colors flex-shrink-0">
          <Search size={18} />
        </button>

        {/* Menu */}
        <button className="w-6 h-[34px] flex items-center justify-center text-[#6B7280] hover:text-[#1F2937] flex-shrink-0">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <circle cx="8" cy="3" r="1.5" />
            <circle cx="8" cy="8" r="1.5" />
            <circle cx="8" cy="13" r="1.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
