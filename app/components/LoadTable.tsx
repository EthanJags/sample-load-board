"use client";

import { useState } from "react";
import {
  ArrowUp,
  ArrowDown,
  Info,
  Check,
} from "lucide-react";
import { Load } from "@/app/lib/types";
import LoadDetail from "./LoadDetail";
import BookingModal from "./BookingModal";

function getTripColor(miles: number): string {
  if (miles >= 700) return "bg-[#22C55E] text-white";
  if (miles >= 650) return "bg-[#3B82F6] text-white";
  if (miles >= 600) return "bg-[#F59E0B] text-white";
  return "bg-[#6B7280] text-white";
}

const COL_TEMPLATE =
  "36px 55px 85px 28px 55px minmax(130px,1fr) 60px 50px 110px minmax(160px,1.5fr) 75px 55px";

interface LoadTableProps {
  loads: Load[];
}

export default function LoadTable({ loads }: LoadTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [bookingLoad, setBookingLoad] = useState<Load | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <>
      <div className="bg-white">
        {/* Table Header */}
        <div
          className="items-center px-3 py-2 border-b border-[#E5E7EB] bg-[#F9FAFB] text-[10px] font-bold text-[#6B7280] uppercase tracking-wider select-none"
          style={{ display: "grid", gridTemplateColumns: COL_TEMPLATE }}
        >
          <div className="flex items-center justify-center">
            <input
              type="checkbox"
              className="w-3.5 h-3.5 rounded border-[#D1D5DB] accent-[#2563EB]"
            />
          </div>
          <button className="flex items-center gap-0.5 hover:text-[#374151]">
            AGE <ArrowUp size={10} />
          </button>
          <button className="flex items-center gap-0.5 hover:text-[#374151]">
            RATE <ArrowDown size={10} />
          </button>
          <div>
            <Info size={10} />
          </div>
          <button className="flex items-center gap-0.5 hover:text-[#374151]">
            TRIP <ArrowUp size={10} />
          </button>
          <button className="flex items-center gap-0.5 hover:text-[#374151]">
            DH-O <ArrowUp size={10} />
          </button>
          <button className="flex items-center gap-0.5 hover:text-[#374151]">
            PICK UP <ArrowUp size={10} />
          </button>
          <div></div>
          <div>EQUIPMENT</div>
          <div>COMPANY</div>
          <div className="text-right pr-1"></div>
          <div className="text-center text-[9px]">LANEMAKERS</div>
        </div>

        {/* Table Rows */}
        {loads.map((load) => (
          <div key={load.id}>
            <div
              onClick={() => toggleExpand(load.id)}
              className={`items-center px-3 py-2 border-b cursor-pointer transition-colors ${
                expandedId === load.id
                  ? "bg-[#EFF6FF] border-[#DBEAFE]"
                  : "border-[#F3F4F6] hover:bg-[#F9FAFB]"
              }`}
              style={{ display: "grid", gridTemplateColumns: COL_TEMPLATE }}
            >
              {/* Checkbox */}
              <div
                className="flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <input
                  type="checkbox"
                  checked={selectedIds.has(load.id)}
                  onChange={() => toggleSelect(load.id)}
                  className="w-3.5 h-3.5 rounded border-[#D1D5DB] accent-[#2563EB]"
                />
              </div>

              {/* Age */}
              <div className="text-xs text-[#374151]">{load.age}</div>

              {/* Rate */}
              <div>
                {load.rate ? (
                  <div>
                    <div className="text-[13px] font-bold text-[#111827] tabular-nums">
                      ${load.rate.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-[#6B7280] tabular-nums">
                      ${load.ratePerMile?.toFixed(2)}*/mi
                    </div>
                  </div>
                ) : (
                  <span className="text-sm text-[#D1D5DB]">–</span>
                )}
              </div>

              {/* Verified */}
              <div className="flex items-center">
                {load.verified && (
                  <Check
                    size={14}
                    className="text-[#22C55E]"
                    strokeWidth={2.5}
                  />
                )}
              </div>

              {/* Trip Miles Badge */}
              <div>
                <span
                  className={`inline-flex items-center justify-center min-w-[38px] px-1.5 py-0.5 rounded text-[11px] font-bold tabular-nums ${getTripColor(
                    load.tripMiles
                  )}`}
                >
                  {load.tripMiles}
                </span>
              </div>

              {/* Route (Origin → Destination with DH counts) */}
              <div className="min-w-0">
                <div className="flex items-center gap-1 text-[11px] text-[#111827] truncate">
                  <span className="text-[#9CA3AF] text-[8px]">{"\u25CF"}</span>
                  <span className="truncate">
                    {load.origin.city},{load.origin.state}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#111827] truncate">
                  <span className="text-[#9CA3AF] text-[8px]">{"\u25CF"}</span>
                  <span className="truncate">
                    {load.destination.city},{load.destination.state}
                  </span>
                </div>
              </div>

              {/* DH Counts */}
              <div className="text-[11px] text-[#6B7280] tabular-nums">
                <div>({load.dhOCount})</div>
                <div>({load.dhDCount})</div>
              </div>

              {/* Pick Up */}
              <div className="text-[11px] text-[#374151]">
                {load.pickupDate}
              </div>

              {/* Equipment */}
              <div>
                <div className="flex items-center gap-1 text-[11px]">
                  <span className="font-semibold text-[#111827]">
                    {load.equipmentCode}
                  </span>
                  <span className="text-[#6B7280]">
                    {load.equipmentType}
                  </span>
                </div>
                <div className="text-[10px] text-[#6B7280] tabular-nums">
                  {load.weight.toLocaleString()} lbs
                </div>
                <div className="text-[10px] text-[#6B7280]">
                  {load.length} ft - {load.loadType}
                </div>
              </div>

              {/* Company */}
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#2563EB] truncate">
                  {load.company.name}
                </div>
                <div className="text-[10px] text-[#2563EB] truncate">
                  {load.company.contact}
                </div>
              </div>

              {/* Credit Score + DTP */}
              <div className="text-[10px] text-[#6B7280] text-right pr-1">
                <div>
                  <span className="font-semibold text-[#111827]">
                    {load.creditScore}
                  </span>{" "}
                  CS
                </div>
                <div>{load.dtp} DTP</div>
              </div>

              {/* Book / Lanemaker */}
              <div className="text-center">
                {load.bookable ? (
                  <span className="text-[11px] font-bold text-[#111827] uppercase tracking-wide">
                    Book
                  </span>
                ) : (
                  <span className="text-xs text-[#D1D5DB]">–</span>
                )}
              </div>
            </div>

            {/* Expanded Detail */}
            {expandedId === load.id && (
              <LoadDetail
                load={load}
                onBook={() => setBookingLoad(load)}
              />
            )}
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {bookingLoad && (
        <BookingModal
          load={bookingLoad}
          onClose={() => setBookingLoad(null)}
          onConfirm={() => {
            alert("Booking confirmed!");
            setBookingLoad(null);
          }}
        />
      )}
    </>
  );
}
