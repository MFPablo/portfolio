"use client";

export function PerspectiveGrid() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Horizontal lines */}
      <div
        className="absolute left-0 right-0 bottom-0 h-[60vh] rc-grid-animate"
        style={{
          background: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 48px,
              rgba(232, 160, 191, 0.08) 48px,
              rgba(232, 160, 191, 0.08) 50px
            )
          `,
          transform: "perspective(500px) rotateX(60deg)",
          transformOrigin: "center bottom",
        }}
      />
      {/* Vertical lines */}
      <div
        className="absolute left-0 right-0 bottom-0 h-[60vh]"
        style={{
          background: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 48px,
              rgba(122, 172, 179, 0.06) 48px,
              rgba(122, 172, 179, 0.06) 50px
            )
          `,
          transform: "perspective(500px) rotateX(60deg)",
          transformOrigin: "center bottom",
        }}
      />
    </div>
  );
}
