import { FILTER_OPTIONS } from "@/data/mockData";

export default function FilterPanel({ filters, onFilterChange, resultCount }) {
  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="animate-slideInLeft">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold" style={{ color: "var(--color-text-primary)" }}>
            🔍 필터
          </h2>
          <p className="text-sm mt-0.5" style={{ color: "var(--color-text-muted)" }}>
            조건에 맞는 웨딩홀을 찾아보세요
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-sm font-semibold"
          style={{
            background: "var(--color-cream-200)",
            color: "var(--color-gold-600)",
          }}>
          {resultCount}건
        </span>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4">
        <FilterGroup
          label="🍽️ 식사 유형"
          options={FILTER_OPTIONS.mealType}
          value={filters.mealType}
          onChange={(v) => handleChange("mealType", v)}
        />
        <FilterGroup
          label="👥 보증 인원"
          options={FILTER_OPTIONS.guaranteeRange}
          value={filters.guaranteeRange}
          onChange={(v) => handleChange("guaranteeRange", v)}
        />
        <FilterGroup
          label="💰 예상 대관료"
          options={FILTER_OPTIONS.costRange}
          value={filters.costRange}
          onChange={(v) => handleChange("costRange", v)}
        />
        <FilterGroup
          label="🅿️ 주차 여건"
          options={FILTER_OPTIONS.parkingGrade}
          value={filters.parkingGrade}
          onChange={(v) => handleChange("parkingGrade", v)}
        />
      </div>

      {/* Reset */}
      <button
        onClick={() =>
          onFilterChange({
            mealType: "ALL",
            guaranteeRange: "ALL",
            costRange: "ALL",
            parkingGrade: "ALL",
          })
        }
        className="w-full mt-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer"
        style={{
          border: "1px solid var(--color-border-default)",
          background: "transparent",
          color: "var(--color-text-secondary)",
        }}
        onMouseEnter={(e) => {
          e.target.style.background = "var(--color-cream-100)";
          e.target.style.borderColor = "var(--color-gold-400)";
        }}
        onMouseLeave={(e) => {
          e.target.style.background = "transparent";
          e.target.style.borderColor = "var(--color-border-default)";
        }}
      >
        ↻ 필터 초기화
      </button>
    </div>
  );
}

function FilterGroup({ label, options, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2" style={{ color: "var(--color-text-secondary)" }}>
        {label}
      </label>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer"
            style={{
              background: value === opt.value
                ? "linear-gradient(135deg, var(--color-gold-400), var(--color-gold-600))"
                : "var(--color-bg-card)",
              color: value === opt.value ? "white" : "var(--color-text-secondary)",
              border: value === opt.value
                ? "1px solid transparent"
                : "1px solid var(--color-border-light)",
              boxShadow: value === opt.value ? "var(--shadow-glow)" : "none",
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
