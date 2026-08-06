import { getRatingColor } from "@/utils/colors";

export function Legend() {
  const items = [
    { label: "Excellent", rating: 9.5 },
    { label: "Great", rating: 8.5 },
    { label: "Good", rating: 7.5 },
    { label: "Okay", rating: 6.5 },
    { label: "Mediocre", rating: 5.5 },
    { label: "Bad", rating: 4.5 },
  ];

  return (
    <div className="flex gap-x-3 gap-y-2 sm:gap-4 items-center justify-start flex-wrap text-xs sm:text-sm">
      {items.map(({ label, rating }) => (
        <div key={label} className="flex items-center gap-1.5 sm:gap-2">
          <div
            className={`w-3 h-3 sm:w-4 sm:h-4 rounded-sm ${getRatingColor(rating)}`}
          />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
