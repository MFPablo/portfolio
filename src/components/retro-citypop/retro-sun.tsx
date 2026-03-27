"use client";

export function RetroSun() {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[60vw] max-w-[600px] aspect-square pointer-events-none">
      <div
        className="w-full h-1/2 rounded-t-full overflow-hidden relative"
        style={{
          background: "linear-gradient(180deg, #F4A261 0%, #E8788A 50%, #B8A9E8 100%)",
        }}
      >
        {/* Horizontal stripe cutouts */}
        {[0.55, 0.65, 0.73, 0.80, 0.86, 0.91].map((pos, i) => (
          <div
            key={i}
            className="absolute left-0 right-0"
            style={{
              top: `${pos * 100}%`,
              height: `${(i + 1) * 1.5}%`,
              backgroundColor: "#F5E6F0",
            }}
          />
        ))}
      </div>
    </div>
  );
}
