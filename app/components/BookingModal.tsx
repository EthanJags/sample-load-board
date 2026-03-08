"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Load } from "@/app/lib/types";

interface BookingModalProps {
  load: Load;
  onClose: () => void;
  onConfirm: () => void;
}

export default function BookingModal({
  load,
  onClose,
  onConfirm,
}: BookingModalProps) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="fixed inset-0 z-[100]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/20" />
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 w-[380px] bg-white rounded-lg shadow-xl border border-[#E5E7EB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-2">
          <h2 className="text-base font-bold text-[#1F2937]">
            Confirm Load Booking
          </h2>
          <button
            onClick={onClose}
            className="text-[#9CA3AF] hover:text-[#6B7280]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-5 pb-5">
          <p className="text-xs text-[#6B7280] mb-4">
            By confirming, you are agreeing to the posted rate:
          </p>

          {/* Rate */}
          <div className="mb-5">
            <span className="text-[10px] text-[#6B7280] uppercase tracking-wide">
              Rate
            </span>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-bold text-[#1F2937]">
                ${load.rate?.toLocaleString()}
              </span>
              <span className="text-sm text-[#6B7280]">
                ${load.ratePerMile?.toFixed(2)}*/mi
              </span>
            </div>
          </div>

          {/* Origin */}
          <div className="flex items-start gap-2 mb-1">
            <div className="w-2.5 h-2.5 rounded-sm bg-[#2563EB] mt-1 flex-shrink-0" />
            <div>
              <div className="text-sm font-semibold text-[#1F2937]">
                {load.origin.city}, {load.origin.state}
              </div>
              <div className="text-xs text-[#6B7280]">
                Jun 13 → Jun 13
              </div>
            </div>
          </div>

          {/* Connector */}
          <div className="ml-1 w-px h-3 bg-[#D1D5DB] mb-1" />

          {/* Destination */}
          <div className="flex items-start gap-2 mb-5">
            <div className="w-2.5 h-2.5 rounded-sm bg-[#2563EB] mt-1 flex-shrink-0" />
            <div>
              <div className="text-sm font-semibold text-[#1F2937]">
                {load.destination.city}, {load.destination.state}
              </div>
            </div>
          </div>

          <p className="text-xs text-[#6B7280] mb-4">
            You will receive a confirmation if your request is accepted or
            rejected.
          </p>

          {/* Agreement Checkbox */}
          <label className="flex items-start gap-2.5 mb-5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-4 h-4 rounded border-[#D1D5DB] text-[#2563EB] focus:ring-[#2563EB] mt-0.5 accent-[#2563EB]"
            />
            <span className="text-xs text-[#374151] leading-relaxed">
              I agree to book this load for the rate listed above.
            </span>
          </label>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2 text-sm font-medium text-[#374151] border border-[#D1D5DB] rounded hover:bg-[#F9FAFB] transition-colors"
            >
              CANCEL
            </button>
            <button
              onClick={onConfirm}
              disabled={!agreed}
              className={`px-5 py-2 text-sm font-medium text-white rounded transition-colors ${
                agreed
                  ? "bg-[#2563EB] hover:bg-[#1D4ED8]"
                  : "bg-[#93C5FD] cursor-not-allowed"
              }`}
            >
              CONFIRM BOOKING
            </button>
          </div>

          {/* Attempts */}
          <div className="text-center text-[10px] text-[#9CA3AF] mt-3">
            5 attempts remaining
          </div>
        </div>
      </div>
    </div>
  );
}
