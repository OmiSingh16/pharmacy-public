"use client";

export function Hero3D() {
  return (
    <div className="stage" aria-hidden="true">
      <div className="scene">
        <div className="cross">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className={i === 0 || i === 23 ? "layer face" : "layer"}
              style={{ transform: `translateZ(${(i - 11.5) * 2}px)` }}
            />
          ))}
        </div>
        <div className="orbit">
          <span className="pill p1" />
          <span className="pill p2" />
          <span className="pill p3" />
        </div>
      </div>
      <div className="shadow" />
    </div>
  );
}