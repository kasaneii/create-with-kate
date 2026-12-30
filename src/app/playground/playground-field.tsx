"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useGSAP } from "@/lib/animation/gsap";
import { attachField, type Point } from "./field-motion";
import { artwork, artworkSizes, type ArtworkImages } from "./playground-artwork";

const gap = 64;
type Frame = { width: number; height: number; pitch: number };
const initialFrame: Frame = { width: 1920, height: 1000, pitch: 264 };

function useFieldFrame(field: { current: HTMLDivElement | null }) {
  const [frame, setFrame] = useState(initialFrame);
  useEffect(() => {
    const node = field.current;
    if (!node) return;
    function measure() {
      if (!node) return;
      const tileSize = parseFloat(getComputedStyle(node).getPropertyValue("--playground-tile-size"));
      const next = { width: node.clientWidth, height: node.clientHeight, pitch: tileSize + gap };
      setFrame(current => current.width === next.width && current.height === next.height && current.pitch === next.pitch
        ? current : next);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    return () => observer.disconnect();
  }, [field]);
  return frame;
}

function artworkFor(column: number, row: number) {
  // Use the audited coordinate sequence, including its reflection across the origin.
  return artwork[Math.abs((column * 92821 + row * 12347) % artwork.length)]!;
}

function FieldTiles({ origin, frame, images }: { origin: Point; frame: Frame; images: ArtworkImages }) {
  const firstColumn = origin.x - 1;
  const firstRow = origin.y - 1;
  const columns = Math.ceil(frame.width / frame.pitch) + 3;
  const rows = Math.ceil(frame.height / frame.pitch) + 3;
  const tiles = [];

  for (let row = firstRow; row < firstRow + rows; row++) {
    for (let column = firstColumn; column < firstColumn + columns; column++) {
      const [id, height] = artworkFor(column, row);
      const style = {
        "--tile-column": column,
        "--tile-row": row,
        "--artwork-width": Math.min(100, 585 / height * 100) + "%",
        "--artwork-height": Math.min(100, height / 585 * 100) + "%",
      } as CSSProperties;
      tiles.push(
        <div className="playground-tile" key={column + "," + row} data-column={column} data-row={row} style={style}>
          <div className="playground-artwork" data-source-asset={"asset-" + id}>
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-optimized static derivatives (D091) */}
            <img {...images[id]} sizes={artworkSizes} alt="" loading="lazy" decoding="async" draggable={false} />
          </div>
        </div>,
      );
    }
  }

  return (
    <div
      className="playground-tiles"
      aria-hidden="true"
      style={{ "--field-x": "0px", "--field-y": "0px" } as CSSProperties}
    >
      {tiles}
    </div>
  );
}

export function PlaygroundField({ images }: { images: ArtworkImages }) {
  const field = useRef<HTMLDivElement>(null);
  const frame = useFieldFrame(field);
  const pitch = useRef(initialFrame.pitch);
  const offset = useRef<Point>({ x: 0, y: 0 });
  const [origin, setOrigin] = useState<Point>({ x: 0, y: 0 });
  const windowStart = useRef(origin);

  // Reconcile only when a grid boundary is crossed. A one-tile buffer covers
  // both directions while React mounts the next row or column.
  const updateWindow = useCallback((position: Point) => {
    offset.current = position;
    const x = Math.floor(-position.x / pitch.current);
    const y = Math.floor(-position.y / pitch.current);
    if (x !== windowStart.current.x || y !== windowStart.current.y) {
      windowStart.current = { x, y };
      setOrigin(windowStart.current);
    }
  }, []);

  useLayoutEffect(() => {
    pitch.current = frame.pitch;
    updateWindow(offset.current);
  }, [frame.pitch, updateWindow]);

  useGSAP(() => attachField(field.current!, updateWindow), { scope: field });

  return (
    <>
      <p id="playground-controls" className="sr-only">Use the arrow keys to pan the artwork. You can also drag or swipe.</p>
      <div
        ref={field}
        className="playground-field"
        role="region"
        aria-label="Artwork field"
        aria-describedby="playground-controls"
        tabIndex={0}
        data-native-scroll
        data-panning="false"
      >
        <FieldTiles origin={origin} frame={frame} images={images} />
      </div>
    </>
  );
}
