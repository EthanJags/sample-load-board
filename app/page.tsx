"use client";

import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import LoadTable from "./components/LoadTable";
import { Load } from "./lib/types";

export default function Home() {
  const [loads, setLoads] = useState<Load[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [similarResults, setSimilarResults] = useState(0);
  const [laneRate, setLaneRate] = useState({ rate: 0, perMile: 0 });
  const [triHaul, setTriHaul] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLoads() {
      try {
        const res = await fetch("/api/loads");
        const data = await res.json();
        setLoads(data.loads);
        setTotalResults(data.totalResults);
        setSimilarResults(data.similarResults);
        setLaneRate(data.laneRate);
        setTriHaul(data.triHaul);
      } catch (err) {
        console.error("Failed to fetch loads:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchLoads();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#F3F4F6]">
      <Sidebar />

      {/* Main Content */}
      <main className="ml-[220px] flex-1 flex flex-col min-h-screen">
        <SearchBar />
        <FilterBar
          totalResults={totalResults}
          similarResults={similarResults}
          laneRate={laneRate}
          triHaul={triHaul}
        />

        {/* Load Table */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="flex items-center gap-3 text-[#6B7280]">
                <svg
                  className="animate-spin h-5 w-5"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                <span className="text-sm">Loading search results...</span>
              </div>
            </div>
          ) : (
            <LoadTable loads={loads} />
          )}
        </div>
      </main>
    </div>
  );
}
