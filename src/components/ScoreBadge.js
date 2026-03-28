export default function ScoreBadge({ score, size = "md" }) {
  const getScoreClass = (s) => {
    if (s >= 7.5) return "score-high";
    if (s >= 5.0) return "score-mid";
    return "score-low";
  };

  const sizeStyles = {
    sm: { width: 28, height: 28, fontSize: 11, borderRadius: 6 },
    md: { width: 36, height: 36, fontSize: 14, borderRadius: 10 },
    lg: { width: 44, height: 44, fontSize: 17, borderRadius: 12 },
  };

  const s = sizeStyles[size] || sizeStyles.md;

  return (
    <div
      className={`score-badge ${getScoreClass(score)}`}
      style={{
        width: s.width,
        height: s.height,
        fontSize: s.fontSize,
        borderRadius: s.borderRadius,
      }}
    >
      {score?.toFixed(1) ?? "-"}
    </div>
  );
}
