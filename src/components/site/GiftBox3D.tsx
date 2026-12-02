import type { CSSProperties } from "react";

/** Small decorative CSS 3D gift box that slowly rotates. */
export function GiftBox3D({ size = 72, className }: { size?: number; className?: string }) {
  const style = { "--s": `${size}px` } as CSSProperties;
  return (
    <div className={className} aria-hidden="true">
      <div className="gift3d-stage">
        <div className="gift3d" style={style}>
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
