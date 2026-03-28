import Link from "next/link";
import { VENUE_SCORES } from "@/data/mockData";
import ScoreBadge from "./ScoreBadge";

export default function VenueCard({ venue, isInCompare, onToggleCompare, animationDelay = 0 }) {
  const score = VENUE_SCORES[venue.id];
  const mealTypeLabel = {
    BUFFET: "뷔페",
    KOREAN_COURSE: "한상차림",
    MIXED: "뷔페+한상",
  };

  return (
    <div
      className="animate-fadeInUp rounded-2xl overflow-hidden transition-all duration-300 group"
      style={{
        background: "var(--color-bg-card)",
        boxShadow: "var(--shadow-card)",
        border: "1px solid var(--color-border-light)",
        animationDelay: `${animationDelay}ms`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow-card-hover)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow-card)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Image Placeholder */}
      <div className="relative h-40 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, var(--color-cream-200), var(--color-cream-300))",
        }}>
        {/* Abstract venue illustration */}
        <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-30">
          🏛️
        </div>

        {/* Overall Score */}
        {score && (
          <div className="absolute top-3 left-3">
            <ScoreBadge score={score.avgOverallScore} size="lg" />
          </div>
        )}

        {/* Compare Toggle */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleCompare(venue.id);
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer"
          style={{
            background: isInCompare
              ? "linear-gradient(135deg, var(--color-rose-400), var(--color-rose-500))"
              : "rgba(255,255,255,0.85)",
            color: isInCompare ? "white" : "var(--color-text-muted)",
            border: "none",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
          title={isInCompare ? "비교 목록에서 제거" : "비교 목록에 추가"}
        >
          {isInCompare ? "✓" : "+"}
        </button>

        {/* District Badge */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg text-xs font-medium"
          style={{
            background: "rgba(255,255,255,0.9)",
            color: "var(--color-text-secondary)",
          }}>
          📍 {venue.district}
        </div>
      </div>

      {/* Content */}
      <Link href={`/venue/${venue.id}`} className="block p-4 no-underline" style={{ color: "inherit" }}>
        {/* Name & Type */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-base font-bold leading-tight" style={{ color: "var(--color-text-primary)" }}>
            {venue.name}
          </h3>
          <span className="shrink-0 px-2 py-0.5 rounded-md text-xs font-medium"
            style={{
              background: "var(--color-cream-100)",
              color: "var(--color-gold-600)",
            }}>
            {mealTypeLabel[venue.mealType]}
          </span>
        </div>

        {/* Station */}
        <p className="text-xs mb-3" style={{ color: "var(--color-text-muted)" }}>
          🚇 {venue.nearestStation}
        </p>

        {/* Score Mini Chart */}
        {score && (
          <div className="flex gap-1 mb-3">
            {[
              { label: "식사", val: score.avgMealScore, color: "#F97316" },
              { label: "주차", val: score.avgParkingScore, color: "#3B82F6" },
              { label: "가격", val: score.avgCostScore, color: "#10B981" },
              { label: "분위기", val: score.avgAmbianceScore, color: "#8B5CF6" },
              { label: "교통", val: score.avgAccessScore, color: "#EC4899" },
            ].map((item) => (
              <div key={item.label} className="flex-1 text-center">
                <div className="h-1.5 rounded-full mb-1" style={{ background: "var(--color-cream-100)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${(item.val / 10) * 100}%`,
                      background: item.color,
                      opacity: 0.8,
                    }}
                  />
                </div>
                <span className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Info Row */}
        <div className="flex items-center gap-3 text-xs" style={{ color: "var(--color-text-muted)" }}>
          <span>👥 {venue.minGuarantee}~{venue.maxCapacity}명</span>
          <span>💰 {venue.estCostMin}~{venue.estCostMax}만</span>
          {score && (
            <span className="ml-auto" style={{ color: "var(--color-text-accent)" }}>
              리뷰 {score.validReviewCount}건
            </span>
          )}
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap gap-1 mt-2">
          {venue.highlights.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-md text-[10px]"
              style={{
                background: "var(--color-sage-50)",
                color: "var(--color-sage-500)",
              }}>
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </div>
  );
}
