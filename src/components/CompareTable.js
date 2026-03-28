import { VENUES, VENUE_SCORES, CATEGORY_LABELS, CATEGORY_COLORS } from "@/data/mockData";
import ScoreBadge from "./ScoreBadge";
import RadarChart from "./RadarChart";
import Link from "next/link";

export default function CompareTable({ venueIds, onRemoveVenue }) {
  const venues = venueIds.map((id) => VENUES.find((v) => v.id === id)).filter(Boolean);
  const scores = venues.map((v) => VENUE_SCORES[v.id]);

  const mealTypeLabel = {
    BUFFET: "뷔페",
    KOREAN_COURSE: "한상차림",
    MIXED: "뷔페+한상",
  };

  const categories = [
    { key: "meal", scoreKey: "avgMealScore", prosKey: "topMealPros", consKey: "topMealCons" },
    { key: "parking", scoreKey: "avgParkingScore", prosKey: "topParkingPros", consKey: "topParkingCons" },
    { key: "cost", scoreKey: "avgCostScore", prosKey: "topCostPros", consKey: "topCostCons" },
    { key: "ambiance", scoreKey: "avgAmbianceScore", prosKey: "topAmbiancePros", consKey: "topAmbianceCons" },
    { key: "access", scoreKey: "avgAccessScore", prosKey: "topAccessPros", consKey: "topAccessCons" },
  ];

  if (venues.length === 0) {
    return (
      <div className="text-center py-20 animate-fadeIn">
        <div className="text-6xl mb-4">📊</div>
        <h3 className="text-xl font-bold mb-2" style={{ color: "var(--color-text-primary)" }}>
          비교할 웨딩홀을 선택해주세요
        </h3>
        <p className="text-sm mb-6" style={{ color: "var(--color-text-muted)" }}>
          지도 탐색에서 웨딩홀 카드의 + 버튼을 눌러 비교 목록에 추가하세요
        </p>
        <Link href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold no-underline text-white transition-all duration-200"
          style={{
            background: "linear-gradient(135deg, var(--color-gold-400), var(--color-gold-600))",
          }}>
          🗺️ 지도로 이동
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fadeInUp">
      {/* Radar Charts Row */}
      <div className="grid gap-6 mb-8" style={{
        gridTemplateColumns: `repeat(${venues.length}, 1fr)`,
      }}>
        {venues.map((venue, idx) => (
          <div key={venue.id} className="rounded-2xl p-5 text-center animate-fadeInUp"
            style={{
              background: "var(--color-bg-card)",
              boxShadow: "var(--shadow-card)",
              border: "1px solid var(--color-border-light)",
              animationDelay: `${idx * 100}ms`,
            }}>
            {/* Remove button */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold" style={{ color: "var(--color-text-primary)" }}>
                {venue.name}
              </span>
              <button
                onClick={() => onRemoveVenue(venue.id)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs cursor-pointer transition-colors"
                style={{
                  background: "var(--color-cream-100)",
                  color: "var(--color-text-muted)",
                  border: "none",
                }}
              >
                ✕
              </button>
            </div>
            <RadarChart scores={scores[idx]} size={240} />
            <div className="mt-2">
              <ScoreBadge score={scores[idx]?.avgOverallScore} size="lg" />
              <p className="text-xs mt-1" style={{ color: "var(--color-text-muted)" }}>
                종합 점수 (리뷰 {scores[idx]?.validReviewCount}건)
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Table */}
      <div className="rounded-2xl overflow-hidden"
        style={{
          background: "var(--color-bg-card)",
          boxShadow: "var(--shadow-card)",
          border: "1px solid var(--color-border-light)",
        }}>
        <table className="w-full border-collapse">
          {/* Header */}
          <thead>
            <tr style={{ background: "var(--color-cream-100)" }}>
              <th className="p-4 text-left text-sm font-semibold"
                style={{ color: "var(--color-text-secondary)", width: "160px" }}>
                항목
              </th>
              {venues.map((v) => (
                <th key={v.id} className="p-4 text-center text-sm font-bold"
                  style={{ color: "var(--color-text-primary)" }}>
                  <Link href={`/venue/${v.id}`} className="no-underline"
                    style={{ color: "var(--color-gold-600)" }}>
                    {v.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Basic Info */}
            <CompareRow label="📍 위치" values={venues.map((v) => v.district)} />
            <CompareRow label="🚇 교통" values={venues.map((v) => v.nearestStation)} />
            <CompareRow label="🍽️ 식사" values={venues.map((v) => mealTypeLabel[v.mealType])} />
            <CompareRow label="💰 1인 식대" values={venues.map((v) => `${(v.mealPricePp / 10000).toFixed(1)}만원`)} highlight="lowest" />
            <CompareRow label="💰 대관료" values={venues.map((v) => `${v.estCostMin}~${v.estCostMax}만`)} />
            <CompareRow label="👥 보증 인원" values={venues.map((v) => `${v.minGuarantee}명`)} />
            <CompareRow label="👥 최대 수용" values={venues.map((v) => `${v.maxCapacity}명`)} highlight="highest" />
            <CompareRow label="🅿️ 주차" values={venues.map((v) => `${v.parkingSlots}대`)} highlight="highest" />
            <CompareRow label="🏛️ 홀 수" values={venues.map((v) => `${v.hallCount}개`)} />

            {/* Divider */}
            <tr>
              <td colSpan={venues.length + 1} className="p-0">
                <div className="h-px" style={{ background: "var(--color-border-default)" }} />
              </td>
            </tr>

            {/* AI Scores */}
            <tr>
              <td colSpan={venues.length + 1} className="px-4 py-3">
                <span className="text-sm font-bold" style={{ color: "var(--color-gold-600)" }}>
                  🤖 AI 감성 분석 비교
                </span>
              </td>
            </tr>

            {categories.map((cat) => (
              <>
                <CompareScoreRow
                  key={cat.key + "-score"}
                  label={`${CATEGORY_LABELS[cat.key]} 점수`}
                  color={CATEGORY_COLORS[cat.key]}
                  scores={scores.map((s) => s?.[cat.scoreKey])}
                />
                <CompareRow
                  key={cat.key + "-pros"}
                  label={`👍 장점`}
                  values={scores.map((s) => s?.[cat.prosKey] || "-")}
                  isSmall
                />
                <CompareRow
                  key={cat.key + "-cons"}
                  label={`👎 단점`}
                  values={scores.map((s) => s?.[cat.consKey] || "-")}
                  isSmall
                  isNegative
                />
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CompareRow({ label, values, highlight, isSmall, isNegative }) {
  // Find best value for highlighting
  let bestIdx = -1;
  if (highlight === "highest") {
    const nums = values.map((v) => parseInt(v) || 0);
    bestIdx = nums.indexOf(Math.max(...nums));
  } else if (highlight === "lowest") {
    const nums = values.map((v) => parseFloat(v) || Infinity);
    bestIdx = nums.indexOf(Math.min(...nums));
  }

  return (
    <tr className="transition-colors duration-150"
      style={{ borderBottom: "1px solid var(--color-border-light)" }}
      onMouseEnter={(e) => e.currentTarget.style.background = "var(--color-cream-50)"}
      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
    >
      <td className="px-4 py-3 text-xs font-medium" style={{ color: "var(--color-text-muted)" }}>
        {label}
      </td>
      {values.map((val, idx) => (
        <td key={idx} className="px-4 py-3 text-center"
          style={{
            fontSize: isSmall ? 11 : 13,
            fontWeight: bestIdx === idx ? 700 : 400,
            color: isNegative
              ? "var(--color-rose-500)"
              : bestIdx === idx
                ? "var(--color-gold-600)"
                : "var(--color-text-secondary)",
          }}>
          {bestIdx === idx && <span className="text-xs">⭐ </span>}
          {val}
        </td>
      ))}
    </tr>
  );
}

function CompareScoreRow({ label, color, scores }) {
  const maxScore = Math.max(...scores.filter(Boolean));

  return (
    <tr style={{ borderBottom: "1px solid var(--color-border-light)", background: "var(--color-cream-50)" }}>
      <td className="px-4 py-3 text-xs font-semibold" style={{ color }}>
        {label}
      </td>
      {scores.map((score, idx) => (
        <td key={idx} className="px-4 py-3 text-center">
          <div className="flex items-center justify-center gap-2">
            <div className="w-16 h-2 rounded-full" style={{ background: "var(--color-cream-200)" }}>
              <div className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${((score || 0) / 10) * 100}%`,
                  background: color,
                  opacity: score === maxScore ? 1 : 0.5,
                }} />
            </div>
            <span className="text-sm font-bold" style={{
              color: score === maxScore ? color : "var(--color-text-muted)",
            }}>
              {score?.toFixed(1) ?? "-"}
            </span>
          </div>
        </td>
      ))}
    </tr>
  );
}
