import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";
import dynamic from "next/dynamic";
import { VENUES, VENUE_SCORES, REVIEW_ANALYSES, CATEGORY_LABELS, CATEGORY_COLORS } from "@/data/mockData";
import ScoreBadge from "@/components/ScoreBadge";

const RadarChart = dynamic(() => import("@/components/RadarChart"), { ssr: false });

export default function VenueDetailPage({ compareList = [], onToggleCompare }) {
  const router = useRouter();
  const { id } = router.query;
  const venueId = parseInt(id);

  const venue = VENUES.find((v) => v.id === venueId);
  const score = VENUE_SCORES[venueId];
  const reviews = REVIEW_ANALYSES[venueId] || [];

  if (!venue) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-fadeIn">
          <div className="text-5xl mb-4">🏛️</div>
          <h2 className="text-xl font-bold mb-2" style={{ color: "var(--color-text-primary)" }}>
            웨딩홀을 찾을 수 없습니다
          </h2>
          <Link href="/" className="text-sm no-underline" style={{ color: "var(--color-gold-600)" }}>
            ← 메인으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  const mealTypeLabel = {
    BUFFET: "뷔페",
    KOREAN_COURSE: "한상차림",
    MIXED: "뷔페+한상",
  };

  const isInCompare = compareList.includes(venueId);

  const categories = [
    { key: "meal", icon: "🍽️", scoreKey: "avgMealScore", prosKey: "topMealPros", consKey: "topMealCons" },
    { key: "parking", icon: "🅿️", scoreKey: "avgParkingScore", prosKey: "topParkingPros", consKey: "topParkingCons" },
    { key: "cost", icon: "💰", scoreKey: "avgCostScore", prosKey: "topCostPros", consKey: "topCostCons" },
    { key: "ambiance", icon: "✨", scoreKey: "avgAmbianceScore", prosKey: "topAmbiancePros", consKey: "topAmbianceCons" },
    { key: "access", icon: "🚇", scoreKey: "avgAccessScore", prosKey: "topAccessPros", consKey: "topAccessCons" },
  ];

  return (
    <>
      <Head>
        <title>{venue.name} — WeddingLens AI 분석</title>
        <meta name="description" content={`${venue.name}의 AI 감성 분석 결과: 식사, 주차, 대관료, 홀 분위기, 교통 정보를 블로그 후기 기반으로 분석합니다.`} />
      </Head>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs mb-6 animate-fadeIn" style={{ color: "var(--color-text-muted)" }}>
          <Link href="/" className="no-underline hover:underline" style={{ color: "var(--color-gold-600)" }}>
            🗺️ 지도 탐색
          </Link>
          <span>›</span>
          <span>{venue.district}</span>
          <span>›</span>
          <span style={{ color: "var(--color-text-primary)" }}>{venue.name}</span>
        </nav>

        {/* Hero Section */}
        <div className="rounded-2xl overflow-hidden mb-8 animate-fadeInUp"
          style={{
            background: "linear-gradient(135deg, var(--color-cream-200), var(--color-cream-300))",
            boxShadow: "var(--shadow-card)",
          }}>
          <div className="relative h-48 sm:h-56 flex items-center justify-center">
            <div className="text-8xl opacity-20">🏛️</div>
            {/* Overlay info */}
            <div className="absolute inset-0 flex flex-col justify-end p-6"
              style={{
                background: "linear-gradient(to top, rgba(31,27,23,0.7), transparent)",
              }}>
              <div className="flex items-end justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {venue.highlights.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-md text-xs font-medium"
                        style={{
                          background: "rgba(255,255,255,0.2)",
                          color: "white",
                          backdropFilter: "blur(4px)",
                        }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    {venue.name}
                  </h1>
                  <p className="text-sm text-white/80">
                    📍 {venue.address} · 🚇 {venue.nearestStation}
                  </p>
                </div>
                {score && (
                  <div className="text-center">
                    <ScoreBadge score={score.avgOverallScore} size="lg" />
                    <p className="text-xs text-white/70 mt-1">종합</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-8 animate-fadeInUp" style={{ animationDelay: "100ms" }}>
          <button
            onClick={() => onToggleCompare(venueId)}
            className="flex-1 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200"
            style={{
              background: isInCompare
                ? "linear-gradient(135deg, var(--color-rose-400), var(--color-rose-500))"
                : "var(--color-bg-card)",
              color: isInCompare ? "white" : "var(--color-text-secondary)",
              border: isInCompare ? "none" : "1px solid var(--color-border-default)",
              boxShadow: isInCompare ? "0 4px 16px rgba(232, 93, 93, 0.3)" : "none",
            }}
          >
            {isInCompare ? "✓ 비교 목록에 추가됨" : "+ 비교 목록에 추가"}
          </button>
          <a
            href={`tel:${venue.phone}`}
            className="px-6 py-3 rounded-xl text-sm font-semibold no-underline transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, var(--color-gold-400), var(--color-gold-600))",
              color: "white",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            📞 전화 상담
          </a>
        </div>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { icon: "🍽️", label: "식사 유형", value: mealTypeLabel[venue.mealType] },
            { icon: "👥", label: "보증 인원", value: `${venue.minGuarantee}~${venue.maxCapacity}명` },
            { icon: "💰", label: "대관료", value: `${venue.estCostMin}~${venue.estCostMax}만` },
            { icon: "🅿️", label: "주차", value: `${venue.parkingSlots}대` },
          ].map((item, idx) => (
            <div key={item.label}
              className="rounded-xl p-4 text-center animate-fadeInUp"
              style={{
                background: "var(--color-bg-card)",
                boxShadow: "var(--shadow-card)",
                border: "1px solid var(--color-border-light)",
                animationDelay: `${(idx + 2) * 80}ms`,
              }}>
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className="text-xs mb-0.5" style={{ color: "var(--color-text-muted)" }}>{item.label}</div>
              <div className="text-sm font-bold" style={{ color: "var(--color-text-primary)" }}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* AI Analysis Section */}
        {score && (
          <>
            <div className="flex items-center gap-3 mb-5 animate-fadeInUp" style={{ animationDelay: "400ms" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{
                  background: "linear-gradient(135deg, var(--color-gold-400), var(--color-gold-600))",
                  color: "white",
                }}>
                🤖
              </div>
              <div>
                <h2 className="text-lg font-bold" style={{ color: "var(--color-text-primary)" }}>
                  AI 감성 분석 리포트
                </h2>
                <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                  네이버 블로그 후기 {score.validReviewCount}건 분석 결과
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Radar Chart */}
              <div className="rounded-2xl p-6 animate-fadeInUp"
                style={{
                  background: "var(--color-bg-card)",
                  boxShadow: "var(--shadow-card)",
                  border: "1px solid var(--color-border-light)",
                  animationDelay: "500ms",
                }}>
                <h3 className="text-sm font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>
                  카테고리별 점수 분포
                </h3>
                <RadarChart scores={score} size={300} />
              </div>

              {/* Category Detail Cards */}
              <div className="flex flex-col gap-3">
                {categories.map((cat, idx) => (
                  <div key={cat.key}
                    className="rounded-xl p-4 animate-fadeInUp transition-all duration-200"
                    style={{
                      background: "var(--color-bg-card)",
                      boxShadow: "var(--shadow-card)",
                      border: "1px solid var(--color-border-light)",
                      animationDelay: `${(idx + 6) * 80}ms`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = "var(--shadow-card-hover)";
                      e.currentTarget.style.borderColor = CATEGORY_COLORS[cat.key];
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "var(--shadow-card)";
                      e.currentTarget.style.borderColor = "var(--color-border-light)";
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{cat.icon}</span>
                        <span className="text-sm font-bold" style={{ color: "var(--color-text-primary)" }}>
                          {CATEGORY_LABELS[cat.key]}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 rounded-full" style={{ background: "var(--color-cream-100)" }}>
                          <div className="h-full rounded-full"
                            style={{
                              width: `${((score[cat.scoreKey] || 0) / 10) * 100}%`,
                              background: CATEGORY_COLORS[cat.key],
                            }} />
                        </div>
                        <span className="text-sm font-bold" style={{ color: CATEGORY_COLORS[cat.key] }}>
                          {score[cat.scoreKey]?.toFixed(1)}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-2 rounded-lg" style={{ background: "var(--color-sage-50)" }}>
                        <div className="font-semibold mb-1" style={{ color: "var(--color-sage-500)" }}>
                          👍 장점
                        </div>
                        <p style={{ color: "var(--color-text-secondary)" }}>
                          {score[cat.prosKey]}
                        </p>
                      </div>
                      <div className="p-2 rounded-lg" style={{ background: "var(--color-rose-50)" }}>
                        <div className="font-semibold mb-1" style={{ color: "var(--color-rose-500)" }}>
                          👎 단점
                        </div>
                        <p style={{ color: "var(--color-text-secondary)" }}>
                          {score[cat.consKey]}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Individual Reviews */}
            {reviews.length > 0 && (
              <>
                <h3 className="text-lg font-bold mb-4 animate-fadeInUp"
                  style={{ color: "var(--color-text-primary)", animationDelay: "800ms" }}>
                  📝 개별 리뷰 분석 ({reviews.length}건)
                </h3>
                <div className="flex flex-col gap-4 mb-8">
                  {reviews.map((review, idx) => (
                    <ReviewCard key={review.id} review={review} delay={idx * 100 + 900} />
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* Back to Map */}
        <div className="text-center py-8 animate-fadeIn">
          <Link href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold no-underline transition-all duration-200"
            style={{
              background: "var(--color-bg-card)",
              color: "var(--color-text-secondary)",
              border: "1px solid var(--color-border-default)",
              boxShadow: "var(--shadow-card)",
            }}>
            ← 지도로 돌아가기
          </Link>
        </div>
      </div>
    </>
  );
}

function ReviewCard({ review, delay }) {
  const getScoreColor = (s) => {
    if (s >= 8) return "var(--color-score-high)";
    if (s >= 5) return "var(--color-score-mid)";
    return "var(--color-score-low)";
  };

  const cats = [
    { label: "식사", score: review.mealScore },
    { label: "주차", score: review.parkingScore },
    { label: "가격", score: review.costScore },
    { label: "분위기", score: review.ambianceScore },
    { label: "교통", score: review.accessScore },
  ];

  return (
    <div className="rounded-2xl p-5 animate-fadeInUp transition-all duration-200"
      style={{
        background: "var(--color-bg-card)",
        boxShadow: "var(--shadow-card)",
        border: "1px solid var(--color-border-light)",
        animationDelay: `${delay}ms`,
      }}
      onMouseEnter={(e) => e.currentTarget.style.boxShadow = "var(--shadow-card-hover)"}
      onMouseLeave={(e) => e.currentTarget.style.boxShadow = "var(--shadow-card)"}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-sm font-bold" style={{ color: "var(--color-text-primary)" }}>
            {review.blogTitle}
          </h4>
          <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>
            ✍️ {review.blogAuthor} · {review.blogDate}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {review.isAdSuspected && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium"
              style={{ background: "var(--color-rose-100)", color: "var(--color-rose-500)" }}>
              ⚠️ 광고 의심
            </span>
          )}
          <ScoreBadge score={review.overallScore} size="sm" />
        </div>
      </div>

      {/* Score Mini Bars */}
      <div className="flex gap-2 mb-3">
        {cats.map((cat) => (
          <div key={cat.label} className="flex-1">
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>{cat.label}</span>
              <span className="text-[10px] font-bold"
                style={{ color: cat.score ? getScoreColor(cat.score) : "var(--color-text-muted)" }}>
                {cat.score ?? "-"}
              </span>
            </div>
            <div className="h-1.5 rounded-full" style={{ background: "var(--color-cream-100)" }}>
              <div className="h-full rounded-full transition-all duration-700"
                style={{
                  width: cat.score ? `${(cat.score / 10) * 100}%` : "0%",
                  background: cat.score ? getScoreColor(cat.score) : "transparent",
                }} />
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="p-3 rounded-xl text-xs leading-relaxed"
        style={{
          background: "var(--color-cream-50)",
          color: "var(--color-text-secondary)",
          borderLeft: "3px solid var(--color-gold-400)",
        }}>
        💬 {review.overallSummary}
      </div>
    </div>
  );
}
