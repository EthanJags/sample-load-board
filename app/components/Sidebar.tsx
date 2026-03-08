"use client";

import {
  LayoutDashboard,
  Truck,
  Lock,
  Search,
  Package,
  Send,
  Layers,
  MapPin,
  Bookmark,
  Globe,
  TruckIcon,
  Headphones,
  Wrench,
  MessageSquare,
  Bell,
  ChevronDown,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Truck, label: "Search Trucks" },
  { icon: Lock, label: "Private Loads" },
  { icon: Search, label: "Search Loads", active: true },
  { icon: Package, label: "My Shipments", section: true },
  { icon: Send, label: "Post a Shipment" },
  { icon: Layers, label: "Multiple Shipments" },
  { icon: MapPin, label: "New Tracking Request", arrow: true },
  { icon: Bookmark, label: "My Loads" },
  { icon: Globe, label: "Private Network" },
  { icon: TruckIcon, label: "My Trucks" },
  { icon: Headphones, label: "Live Support" },
  { icon: Wrench, label: "Tools" },
];

const bottomItems = [
  { icon: MessageSquare, label: "Send Feedback" },
  { icon: Bell, label: "Notifications" },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[220px] bg-[#1B2A3D] flex flex-col z-50">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-white/10">
        <div className="flex items-center gap-1">
          <div className="bg-[#2563EB] text-white text-[10px] font-bold px-1 py-0.5 rounded-sm tracking-wider">
            D A T
          </div>
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-white text-xs font-semibold tracking-wide">
            One
          </span>
        </div>
        <div className="text-[#8B9DC3] text-[10px] tracking-wider">
          Freight
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto py-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-2 text-left text-[13px] transition-colors ${
                item.active
                  ? "bg-[#253B54] text-white border-l-3 border-[#2563EB]"
                  : "text-[#8B9DC3] hover:bg-[#253B54] hover:text-white border-l-3 border-transparent"
              } ${item.section ? "mt-2 pt-3 border-t border-white/10" : ""}`}
            >
              <Icon size={16} strokeWidth={1.5} />
              <span>{item.label}</span>
              {item.arrow && (
                <span className="ml-auto text-[#8B9DC3] text-[10px]">↗</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Items */}
      <div className="border-t border-white/10 py-1">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className="w-full flex items-center gap-3 px-4 py-2 text-left text-[13px] text-[#8B9DC3] hover:bg-[#253B54] hover:text-white transition-colors"
            >
              <Icon size={16} strokeWidth={1.5} />
              <span>{item.label}</span>
            </button>
          );
        })}
        {/* User */}
        <button className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-[13px] text-[#8B9DC3] hover:bg-[#253B54] hover:text-white transition-colors">
          <div className="w-4 h-4 rounded-full bg-[#8B9DC3] flex items-center justify-center text-[8px] text-[#1B2A3D] font-bold">
            L
          </div>
          <span>Lindsay Neff</span>
          <ChevronDown size={14} className="ml-auto" />
        </button>
      </div>
    </aside>
  );
}
