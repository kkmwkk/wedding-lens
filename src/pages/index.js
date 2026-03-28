import { useState, useMemo } from "react";
import Head from "next/head";
import dynamic from "next/dynamic";
import { VENUES } from "@/data/mockData";
import FilterPanel from "@/components/FilterPanel";
import VenueCard from "@/components/VenueCard";

// Dynamic import for Leaflet (no SSR)
const MapView = dynamic(() => import("@/components/MapView"), { ssr: false });

export default function HomePage({ compareList = [], onToggleCompare }) {
  const [filters, setFilters] = useState({
    mealType: "ALL",
    guaranteeRange: "ALL",
    costRange: "ALL",
    parkingGrade: "ALL",
  });
  const [selectedVenueId, setSelectedVenueId] = useState(null);
  const [viewMode, setViewMode] = useState("map"); // 'map' | 'list'
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filteredVenues = useMemo(() => {
    return VENUES.filter((v) => {
      if (filters.mealType !== "ALL" && v.mealType !== filters.mealType) return false;
      if (filters.parkingGrade !== "ALL" && v.parkingGrade !== filters.parkingGrade) return false;
      if (filters.costRange !== "ALL") {
        if (filters.costRange === "LOW" && v.estCostMax > 700) return false;
        if (filters.costRange === "MID" && (v.estCostMin > 1200 || v.estCostMax < 700)) return false;
        if (filters.costRange === "HIGH" && v.estCostMin < 1200) return false;
      }
      if (filters.guaranteeRange !== "ALL") {
        if (filters.guaranteeRange === "SMALL" && v.minGuarantee > 200) return false;
        if (filters.guaranteeRange === "MEDIUM" && (v.minGuarantee > 300 || v.minGuarantee < 200)) return false;
        if (filters.guaranteeRange === "LARGE" && v.minGuarantee < 300) return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <>
      <Head>
        <title>WeddingLens — AI 기반 웨딩홀 분석 플랫폼</title>
      </Head>

      <div className="flex flex-col" style={{ height: "calc(100vh - 64px - 56px)" }}>
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b"
          style={{
            background: "var(--color-bg-secondary)",
            borderColor: "var(--color-border-light)",
          }}>
          <div className="flex items-center gap-3">
            <h1 className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
              📍 영등포 · 신도림 · 구로 웨딩홀
            </h1>
            <span className="hidden sm:inline px-2 py-0.5 rounded-md text-xs"
              style={{
                background: "var(--color-cream-200)",
                color: "var(--color-gold-600)",
              }}>
              AI 분석 기반
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Sidebar Toggle (Desktop) */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors"
              style={{
                background: sidebarOpen ? "var(--color-cream-200)" : "transparent",
                color: "var(--color-text-secondary)",
                border: "1px solid var(--color-border-light)",
              }}
            >
              {sidebarOpen ? "◀ 필터 접기" : "▶ 필터 열기"}
            </button>
            {/* View Toggle */}
            <div className="flex rounded-lg overflow-hidden"
              style={{ border: "1px solid var(--color-border-light)" }}>
              <button
                onClick={() => setViewMode("map")}
                className="px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors"
                style={{
                  background: viewMode === "map" ? "var(--color-gold-400)" : "var(--color-bg-card)",
                  color: viewMode === "map" ? "white" : "var(--color-text-muted)",
                  border: "none",
                }}
              >
                🗺️ 지도
              </button>
              <button
                onClick={() => setViewMode("list")}
                className="px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors"
                style={{
                  background: viewMode === "list" ? "var(--color-gold-400)" : "var(--color-bg-card)",
                  color: viewMode === "list" ? "white" : "var(--color-text-muted)",
                  border: "none",
                }}
              >
                📋 리스트
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar — Filter + Venue List */}
          {sidebarOpen && (
            <aside
              className="w-[340px] shrink-0 overflow-y-auto border-r flex flex-col"
              style={{
                borderColor: "var(--color-border-light)",
                background: "var(--color-bg-card)",
              }}
            >
              {/* Filter Section */}
              <div className="p-4 border-b" style={{ borderColor: "var(--color-border-light)" }}>
                <FilterPanel
                  filters={filters}
                  onFilterChange={setFilters}
                  resultCount={filteredVenues.length}
                />
              </div>

              {/* Venue List */}
              <div className="flex-1 overflow-y-auto p-3">
                <div className="flex flex-col gap-3">
                  {filteredVenues.length === 0 ? (
                    <div className="text-center py-12 animate-fadeIn">
                      <div className="text-4xl mb-3">🔍</div>
                      <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                        조건에 맞는 웨딩홀이 없습니다
                      </p>
                      <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
                        필터를 조정해보세요
                      </p>
                    </div>
                  ) : (
                    filteredVenues.map((venue, idx) => (
                      <VenueCard
                        key={venue.id}
                        venue={venue}
                        isInCompare={compareList.includes(venue.id)}
                        onToggleCompare={onToggleCompare}
                        animationDelay={idx * 80}
                      />
                    ))
                  )}
                </div>
              </div>
            </aside>
          )}

          {/* Map / List View */}
          <div className="flex-1 relative">
            {viewMode === "map" ? (
              <MapView
                venues={filteredVenues}
                selectedVenueId={selectedVenueId}
                onSelectVenue={setSelectedVenueId}
                compareList={compareList}
              />
            ) : (
              <div className="h-full overflow-y-auto p-6"
                style={{ background: "var(--color-bg-primary)" }}>
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredVenues.map((venue, idx) => (
                    <VenueCard
                      key={venue.id}
                      venue={venue}
                      isInCompare={compareList.includes(venue.id)}
                      onToggleCompare={onToggleCompare}
                      animationDelay={idx * 80}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Compare Float Button */}
            {compareList.length > 0 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-fadeInUp">
                <a
                  href="/compare"
                  className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white no-underline transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, var(--color-gold-400), var(--color-gold-600))",
                    boxShadow: "0 4px 20px rgba(166, 123, 75, 0.4)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                    e.currentTarget.style.boxShadow = "0 6px 28px rgba(166, 123, 75, 0.5)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(166, 123, 75, 0.4)";
                  }}
                >
                  📊 {compareList.length}개 웨딩홀 비교하기
                  <span className="ml-1">→</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
