import styles from "./viewport-blur.module.css";

// Fixed bottom-edge blur shared by the homepage, Contact, Playground, both project
// listings and all fourteen project details (Phase 7A.2). Every one of those source
// pages uses the same layers (checked at 1440 and 390; Resume has none).
// The source layers sample one another. Each mask ramps over an eighth
// of the bottom 150px, with twice the preceding radius.
export function ViewportBlur() {
  return (
    <div aria-hidden="true" className={styles.edge} data-motion-target="viewport-blur">
      {Array.from({ length: 8 }, (_, index) => {
        const start = index * 12.5;
        const filter = "blur(" + 10 / 2 ** (7 - index) + "px)";
        return (
          <span key={index} style={{
            backdropFilter: filter,
            WebkitBackdropFilter: filter,
            maskImage: `linear-gradient(transparent ${start}%, black ${start + 12.5}% ${start + 25}%, transparent ${start + 37.5}%)`,
          }} />
        );
      })}
    </div>
  );
}
