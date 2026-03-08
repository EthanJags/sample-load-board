"use client";

import { Star, Info, ChevronDown, Check } from "lucide-react";
import { Load } from "@/app/lib/types";

interface LoadDetailProps {
  load: Load;
  onBook: () => void;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={12}
          className={
            i <= rating
              ? "fill-[#1F2937] text-[#1F2937]"
              : "fill-none text-[#D1D5DB]"
          }
        />
      ))}
      <span className="text-[10px] text-[#6B7280] ml-1">
        ({rating}.0)
      </span>
    </div>
  );
}

export default function LoadDetail({ load, onBook }: LoadDetailProps) {
  return (
    <div className="bg-white border-t border-[#E5E7EB]">
      <div className="px-6 py-4">
        {/* Top Section - Trip, Rate, Company */}
        <div className="grid grid-cols-[1fr_1fr_1fr] gap-6 mb-5">
          {/* TRIP */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                Trip
              </span>
              <span className="text-xs text-[#6B7280]">
                {load.tripMiles} mi
              </span>
            </div>

            {/* Origin */}
            <div className="flex items-start gap-2 mb-0.5">
              <div className="w-2.5 h-2.5 rounded-sm bg-[#2563EB] mt-1 flex-shrink-0" />
              <div>
                <span className="text-sm font-semibold text-[#1F2937]">
                  {load.origin.city}, {load.origin.state} ({load.dhOCount})
                </span>
                <div className="text-xs text-[#6B7280]">Jun 13</div>
              </div>
            </div>

            {/* Connector line */}
            <div className="ml-1 w-px h-4 bg-[#D1D5DB]" />

            {/* Destination */}
            <div className="flex items-start gap-2">
              <div className="w-2.5 h-2.5 rounded-sm bg-[#2563EB] mt-1 flex-shrink-0" />
              <div>
                <span className="text-sm font-semibold text-[#1F2937]">
                  {load.destination.city}, {load.destination.state} (
                  {load.dhDCount})
                </span>
              </div>
            </div>

            {/* Route icon */}
            <div className="mt-3 flex items-center justify-end">
              <div className="w-6 h-6 rounded-full bg-[#E8F5E9] text-[#4CAF50] flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L12 22M12 2L6 8M12 2L18 8" />
                </svg>
              </div>
            </div>
          </div>

          {/* RATE */}
          <div>
            <div className="mb-3">
              <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                Rate
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-[#6B7280]">Total</span>
                <span className="text-xl font-bold text-[#1F2937]">
                  ${load.rate?.toLocaleString() || "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#6B7280]">Trip</span>
                <span className="text-sm text-[#1F2937]">
                  {load.tripMiles} mi
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#6B7280]">
                  Rate / mile{" "}
                  <Info size={10} className="inline text-[#9CA3AF]" />
                </span>
                <span className="text-sm text-[#1F2937]">
                  ${load.ratePerMile?.toFixed(2) || "—"}
                </span>
              </div>
            </div>
          </div>

          {/* COMPANY */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                Company
              </span>
              <button className="text-[10px] text-[#2563EB] font-semibold uppercase">
                View in Directory
              </button>
            </div>
            <div className="text-sm font-semibold text-[#2563EB] mb-0.5">
              {load.company.name.length > 25
                ? load.company.name.slice(0, 25) + "..."
                : load.company.name}
            </div>
            <div className="text-xs text-[#2563EB] mb-1.5">
              {load.company.email || load.company.contact}
            </div>
            <div className="text-xs text-[#6B7280] mb-0.5">
              {load.company.mcNumber}
            </div>
            <div className="text-xs text-[#6B7280] mb-1.5">
              {load.company.location}
            </div>
            {load.company.rating && (
              <StarRating rating={load.company.rating} />
            )}
          </div>
        </div>

        {/* Equipment & Market Rates */}
        <div className="grid grid-cols-[1fr_2fr_1fr] gap-6 mb-5">
          {/* EQUIPMENT */}
          <div>
            <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-2">
              Equipment
            </span>
            <div className="space-y-1 text-xs">
              <div className="flex gap-4">
                <span className="text-[#6B7280] w-20">Load</span>
                <span className="text-[#1F2937] font-medium">
                  {load.loadType}
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-[#6B7280] w-20">Truck</span>
                <span className="text-[#1F2937] font-medium">
                  {load.equipmentType}
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-[#6B7280] w-20">Length</span>
                <span className="text-[#1F2937] font-medium">
                  {load.length} ft
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-[#6B7280] w-20">Weight</span>
                <span className="text-[#1F2937] font-medium">
                  {load.weight.toLocaleString()} lbs
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-[#6B7280] w-20">Commodity</span>
                <span className="text-[#1F2937] font-medium">
                  {load.commodity || "—"}
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-[#6B7280] w-20">Reference ID</span>
                <span className="text-[#1F2937] font-medium">
                  {load.referenceId || "—"}
                </span>
              </div>
            </div>

            {/* Comments */}
            {load.comments && (
              <div className="mt-4">
                <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-1">
                  Comments
                </span>
                <p className="text-xs text-[#374151] leading-relaxed">
                  {load.comments}
                </p>
              </div>
            )}
          </div>

          {/* MARKET RATES */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                Market Rates
              </span>
              <span className="text-[10px] text-[#9CA3AF]">
                Powered by DAT iQ
              </span>
              <button className="ml-auto text-[10px] text-[#2563EB] font-semibold uppercase">
                Rateview
              </button>
            </div>

            {/* Spot Rate */}
            {load.spotRate && (
              <div className="mb-4 p-3 bg-[#F9FAFB] rounded border border-[#E5E7EB]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-[#374151] uppercase">
                    Spot Rate
                  </span>
                  <span className="text-[10px] text-[#6B7280]">
                    {load.spotRate.market}
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-lg font-bold text-[#1F2937]">
                    ${load.spotRate.rate.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    (${load.spotRate.perMile.toFixed(2)}/mi){" "}
                    <Info size={10} className="inline text-[#9CA3AF]" />
                  </span>
                  <span className="text-xs text-[#6B7280] ml-auto">
                    {load.spotRate.miles} mi | {load.spotRate.average}
                  </span>
                </div>
                <div className="text-[10px] text-[#6B7280]">
                  Range: ${load.spotRate.rangeMin.toLocaleString()} - $
                  {load.spotRate.rangeMax.toLocaleString()} ($
                  {load.spotRate.rangePerMileMin.toFixed(2)} - $
                  {load.spotRate.rangePerMileMax.toFixed(2)}/mi)
                </div>
                <div className="text-[10px] text-[#6B7280]">
                  {load.spotRate.companies} Companies |{" "}
                  {load.spotRate.reports} Reports
                </div>
              </div>
            )}

            {/* Contract Rate */}
            {load.contractRate && (
              <div className="p-3 bg-[#F9FAFB] rounded border border-[#E5E7EB]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-[#374151] uppercase">
                    Contract Rate
                  </span>
                  <span className="text-[10px] text-[#6B7280]">
                    {load.contractRate.market}
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-lg font-bold text-[#1F2937]">
                    ${load.contractRate.rate.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    (${load.contractRate.perMile.toFixed(2)}/mi){" "}
                    <Info size={10} className="inline text-[#9CA3AF]" />
                  </span>
                  <span className="text-xs text-[#6B7280] ml-auto">
                    {load.contractRate.miles} mi |{" "}
                    {load.contractRate.average}
                  </span>
                </div>
                <div className="text-[10px] text-[#6B7280]">
                  Range: ${load.contractRate.rangeMin.toLocaleString()} - $
                  {load.contractRate.rangeMax.toLocaleString()} ($
                  {load.contractRate.rangePerMileMin.toFixed(2)} - $
                  {load.contractRate.rangePerMileMax.toFixed(2)}/mi)
                </div>
                <div className="text-[10px] text-[#6B7280]">
                  {load.contractRate.companies} Companies |{" "}
                  {load.contractRate.reports} Reports
                </div>
              </div>
            )}
          </div>

          {/* LOAD ACTIVITY */}
          <div>
            <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-2">
              Load Activity
            </span>
            <div className="text-xs text-[#6B7280]">
              No activity yet.
            </div>
            <div className="text-[10px] text-[#9CA3AF] mt-0.5">
              Be the first to make...
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 mb-5">
          <button
            onClick={onBook}
            className="w-full py-2.5 text-sm font-semibold text-[#2563EB] border-2 border-[#2563EB] rounded hover:bg-[#EFF6FF] transition-colors uppercase tracking-wide"
          >
            Book Load
          </button>
          <button className="w-full py-2.5 text-sm font-semibold text-[#374151] border border-[#D1D5DB] rounded hover:bg-[#F9FAFB] transition-colors flex items-center justify-center gap-1">
            MARK AS...
            <ChevronDown size={14} />
          </button>
        </div>

        {/* Load Resources */}
        <div className="border-t border-[#E5E7EB] pt-3">
          <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-2">
            Load Resources
          </span>
          <div className="flex items-center gap-6 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#6B7280]">Factor with</span>
              <span className="flex items-center gap-1 font-semibold text-[#1F2937]">
                <Check size={12} className="text-[#2563EB]" />
                OTR Solutions
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#6B7280]">Insurance</span>
              <span className="text-[#6B7280] flex items-center gap-1">
                ◎ DAT Assurance
              </span>
              <span className="text-[#6B7280] flex items-center gap-1">
                ☂ Per Load Insurance
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
