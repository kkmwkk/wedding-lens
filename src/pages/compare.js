import Head from "next/head";
import Link from "next/link";
import dynamic from "next/dynamic";

const CompareTable = dynamic(() => import("@/components/CompareTable"), { ssr: false });

export default function ComparePage({ compareList = [], onRemoveFromCompare, onClearCompare }) {
  return (
    <>
      <Head>
        <title>웨딩홀 비교 — WeddingLens</title>
        <meta name="description" content="관심 웨딩홀을 한눈에 비교합니다. AI 감성분석 기반 식사, 주차, 대관료, 분위기, 교통 비교." />
      </Head>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 animate-fadeIn">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 rounded-lg no-underline transition-colors"
              style={{
                color: "var(--color-text-muted)",
                border: "1px solid var(--color-border-light)",
              }}>
              ←
            </Link>
            <div>
              <h1 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
                📊 웨딩홀 인사이트 비교
              </h1>
              <p className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>
                {compareList.length > 0
                  ? `${compareList.length}개 웨딩홀을 AI 분석 기반으로 비교합니다`
                  : "비교할 웨딩홀을 선택해주세요 (최대 3개)"}
              </p>
            </div>
          </div>
          {compareList.length > 0 && (
            <button
              onClick={onClearCompare}
              className="px-4 py-2 rounded-xl text-xs font-medium cursor-pointer transition-colors"
              style={{
                background: "transparent",
                color: "var(--color-text-muted)",
                border: "1px solid var(--color-border-light)",
              }}
            >
              🗑️ 전체 초기화
            </button>
          )}
        </div>

        {/* Compare Content */}
        <CompareTable
          venueIds={compareList}
          onRemoveVenue={onRemoveFromCompare}
        />

        {/* Tip */}
        {compareList.length > 0 && compareList.length < 3 && (
          <div className="mt-6 p-4 rounded-xl text-center animate-fadeIn"
            style={{
              background: "var(--color-cream-100)",
              border: "1px dashed var(--color-border-gold)",
            }}>
            <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
              💡 최대 3개까지 비교 가능합니다.{" "}
              <Link href="/" className="font-semibold no-underline" style={{ color: "var(--color-gold-600)" }}>
                지도에서 더 추가하기 →
              </Link>
            </p>
          </div>
        )}
      </div>
    </>
  );
}
