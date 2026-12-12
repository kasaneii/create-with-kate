"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

// Field order and intrinsic heights audited on /playground. Every original is 585px wide.
const artwork = [
  [223, 731], [224, 439], [228, 731], [227, 878], [226, 585],
  [225, 819], [229, 731], [230, 390], [215, 679], [214, 848],
  [213, 819], [212, 731], [211, 350], [216, 603], [217, 745],
  [218, 819], [219, 330], [220, 819], [221, 439], [222, 398],
] as const;

const gap = 64;
const wheelLimit = 120;
const wheelSensitivity = 0.4;

type Point = { x: number; y: number };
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

function FieldTiles({ offset, frame }: { offset: Point; frame: Frame }) {
  const firstColumn = Math.floor(-offset.x / frame.pitch);
  const firstRow = Math.floor(-offset.y / frame.pitch);
  const columns = Math.ceil(frame.width / frame.pitch) + 2;
  const rows = Math.ceil(frame.height / frame.pitch) + 2;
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
          <div className="playground-artwork" data-source-asset={"asset-" + id} data-media-state="provisional" />
        </div>,
      );
    }
  }

  return (
    <div
      className="playground-tiles"
      aria-hidden="true"
      style={{ "--field-x": offset.x + "px", "--field-y": offset.y + "px" } as CSSProperties}
    >
      {tiles}
    </div>
  );
}

export function PlaygroundField() {
  const field = useRef<HTMLDivElement>(null);
  const pointer = useRef<(Point & { id: number }) | null>(null);
  const [panning, setPanning] = useState(false);
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const frame = useFieldFrame(field);

  useEffect(() => {
    const node = field.current;
    if (!node) return;
    const wheelDistance = (delta: number) => Math.max(-wheelLimit, Math.min(wheelLimit, delta)) * wheelSensitivity;

    function handleWheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey) return;
      const mode = event.deltaMode;
      const xUnit = mode === WheelEvent.DOM_DELTA_PAGE ? (node?.clientWidth ?? 1) : mode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
      const yUnit = mode === WheelEvent.DOM_DELTA_PAGE ? (node?.clientHeight ?? 1) : mode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
      event.preventDefault();
      setOffset(current => ({
        x: current.x - wheelDistance(event.deltaX * xUnit),
        y: current.y - wheelDistance(event.deltaY * yUnit),
      }));
    }

    node.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      node.removeEventListener("wheel", handleWheel);
      const id = pointer.current?.id;
      pointer.current = null;
      if (id !== undefined && node.hasPointerCapture(id)) node.releasePointerCapture(id);
    };
  }, []);

  function beginPan(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || pointer.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    setPanning(true);
  }

  function movePan(event: PointerEvent<HTMLDivElement>) {
    const previous = pointer.current;
    if (!previous || previous.id !== event.pointerId) return;
    const dx = event.clientX - previous.x;
    const dy = event.clientY - previous.y;
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    setOffset(current => ({ x: current.x + dx, y: current.y + dy }));
  }

  function endPan(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current?.id !== event.pointerId) return;
    pointer.current = null;
    setPanning(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function panByKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const keys: Record<string, Point> = {
      ArrowLeft: { x: 1, y: 0 },
      ArrowRight: { x: -1, y: 0 },
      ArrowUp: { x: 0, y: 1 },
      ArrowDown: { x: 0, y: -1 },
    };
    const direction = keys[event.key];
    if (!direction) return;
    event.preventDefault();
    setOffset(current => ({ x: current.x + direction.x * frame.pitch, y: current.y + direction.y * frame.pitch }));
  }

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
        data-panning={panning}
        onPointerDown={beginPan}
        onPointerMove={movePan}
        onPointerUp={endPan}
        onPointerCancel={endPan}
        onLostPointerCapture={endPan}
        onKeyDown={panByKey}
      >
        <FieldTiles offset={offset} frame={frame} />
      </div>
    </>
  );
}
