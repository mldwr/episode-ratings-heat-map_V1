export const getRatingColor = (rating: number) => {
  // 9.0 - 10: Excellent (Deep, high-contrast Indigo)
  if (rating >= 9.0) return "bg-indigo-900 text-white";

  // 8.0 - 8.9: Good (Bright, clear Blue)
  if (rating >= 8.0) return "bg-blue-500 text-white";

  // 7.0 - 7.9: Above Average (Soft Cyan/Teal)
  if (rating >= 7.0) return "bg-cyan-600 text-white";

  // 6.0 - 6.9: Average (Neutral Slate)
  if (rating >= 6.0) return "bg-slate-400 text-slate-900";

  // 5.0 - 5.9: Below Average (Warning Orange)
  if (rating >= 5.0) return "bg-orange-400 text-slate-900";

  // < 5.0: Poor (Deep Burnt Orange/Brown)
  return "bg-orange-900 text-white";
};

export const getRatingHexColor = (rating: number) => {
  if (rating >= 9.0) return "#312e81"; // indigo-900
  if (rating >= 8.0) return "#3b82f6"; // blue-500
  if (rating >= 7.0) return "#0891b2"; // cyan-600
  if (rating >= 6.0) return "#94a3b8"; // slate-400
  if (rating >= 5.0) return "#fb923c"; // orange-400
  return "#7c2d12"; // orange-900
};

export const getRatingBorderColor = (rating: number) => {
  if (rating >= 9.0) return "border-indigo-900";
  if (rating >= 8.0) return "border-blue-500";
  if (rating >= 7.0) return "border-cyan-600";
  if (rating >= 6.0) return "border-slate-400";
  if (rating >= 5.0) return "border-orange-400";
  return "border-orange-900";
};

export const getRatingTextColor = (rating: number) => {
  if (rating >= 9.0) return "text-white";
  if (rating >= 5.0) return "text-black";
  return "text-white";
};
