/**
 * The Robokalam mascot: the official robot character (thumbs up, cape, the
 * binary globe on its chest). Use this everywhere a robot character appears.
 * Assets: /brand/mascot{,-600,-300}.webp (full figure, transparent) and
 * /brand/mascot-head{,-96}.webp (head only, for small sizes).
 */
export function Mascot({ className = "", sizes = "(min-width: 1024px) 420px, 60vw", float = true, priority = false, alt = "" }: { className?: string; sizes?: string; float?: boolean; priority?: boolean; alt?: string }) {
  return (
    <img
      src="/brand/mascot-600.webp"
      srcSet="/brand/mascot-300.webp 242w, /brand/mascot-600.webp 483w, /brand/mascot.webp 967w"
      sizes={sizes}
      width={967}
      height={1200}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`mascot select-none ${float ? "mascot-float" : ""} ${className}`}
    />
  );
}

/** Just the mascot's head, for small places (the scroll line, the maze game, icons). */
export function MascotHead({ className = "", big = false }: { className?: string; big?: boolean }) {
  return <img src={big ? "/brand/mascot-head.webp" : "/brand/mascot-head-96.webp"} width={big ? 256 : 96} height={big ? 216 : 81} alt="" aria-hidden decoding="async" draggable={false} className={`select-none ${className}`} />;
}

/**
 * Official mascot poses from the Robokalam character sheet (upscaled 4x, transparent).
 * Files: /brand/poses/<pose>.webp and <pose>-sm.webp (half size).
 */
export const POSES = {
  wave: [370, 538], tablet: [342, 571], reading: [456, 532], idea: [467, 569], laptop: [549, 575],
  rover: [460, 558], run: [400, 566], board: [645, 584],
  happy: [426, 323], excited: [419, 324], thinking: [416, 340],
  "icon-navy": [393, 393], "icon-green": [393, 393], "icon-orange": [393, 393],
} as const;
export type Pose = keyof typeof POSES;

export function MascotPose({ pose, className = "", sizes = "(min-width: 1024px) 280px, 40vw", alt = "", priority = false, float = false }: { pose: Pose; className?: string; sizes?: string; alt?: string; priority?: boolean; float?: boolean }) {
  const [w, h] = POSES[pose];
  return (
    <img
      src={`/brand/poses/${pose}.webp`}
      srcSet={`/brand/poses/${pose}-sm.webp ${Math.round(w / 2)}w, /brand/poses/${pose}.webp ${w}w`}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      data-pose={pose}
      className={`mascot select-none ${float ? "mascot-float" : ""} ${className}`}
    />
  );
}
