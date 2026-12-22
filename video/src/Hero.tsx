import { AbsoluteFill, Easing, OffthreadVideo, Sequence, interpolate, random, staticFile, useCurrentFrame } from 'remotion';

// Home hero background: a 28s seamless loop that alternates Tanjung Priok port, North Jakarta, with
// the other units. No text, since the page's own copy sits on top. All footage is from Pexels (free
// licence, no credit required). Port: 3840442 ship and tugs, 3864102 New Priok Container Terminal
// One, 3058057 from above, 2231802 gantry. Garage 7154208, Foodworks 8094284, Tech 1350205.
const SHOTS = ['priok-ship', 'garage-handover', 'priok-cranes', 'foodworks-dimsum', 'priok-above', 'tech-website', 'priok-gantry'];
const DUR = 120;
const CUT = 18; // frames a shot takes to slide in, in slices, over the one before it
const SLICES = 9;
export const HERO_FRAMES = SHOTS.length * DUR;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

const Shot = ({ src }: { src: string }) => {
  const f = useCurrentFrame();
  const scale = interpolate(f, [0, DUR + CUT], [1.02, 1.12]); // slow push-in
  const video = <OffthreadVideo src={staticFile(`clips/${src}.mp4`)} muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})` }} />;
  if (f >= CUT) return <AbsoluteFill style={{ overflow: 'hidden' }}>{video}</AbsoluteFill>;
  return Array.from({ length: SLICES }, (_, i) => {
    const delay = Math.floor(random(`${src}-${i}`) * 7);
    const p = interpolate(f, [delay, delay + CUT - 7], [0, 1], { ...clamp, easing: ease });
    const top = (i * 100) / SLICES;
    return (
      <AbsoluteFill key={i} style={{ transform: `translateX(${(i % 2 ? -1 : 1) * (1 - p) * 100}%)`, clipPath: `inset(${top}% 0 ${100 - top - 100 / SLICES}% 0)` }}>
        {video}
      </AbsoluteFill>
    );
  });
};

// Squares from the Tachi pixel mark drift across each cut, then fade. `d` counts frames from the cut.
const Squares = ({ cut, d }: { cut: number; d: number }) => {
  const opacity = interpolate(d, [-CUT, -4, 20, 55], [0, 1, 1, 0], clamp);
  if (opacity === 0) return null;
  return (
    <AbsoluteFill style={{ opacity }}>
      {Array.from({ length: 9 }, (_, i) => {
        const r = (k: string) => random(`${cut}-${i}-${k}`);
        const size = 60 + Math.round(r('s') * 3) * 30;
        return <div key={i} style={{ position: 'absolute', left: r('x') * 1860, top: r('y') * 1000, width: size, height: size, background: i % 3 ? 'rgba(255,255,255,.28)' : 'rgba(20,102,200,.75)', transform: `translateX(${(r('v') - 0.5) * 5 * d}px)` }} />;
      })}
    </AbsoluteFill>
  );
};

export const Hero = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#1E1E1E' }}>
      {/* the first shot comes back at the end and slides in, so the last frame flows into frame 0 */}
      {[...SHOTS, SHOTS[0]].map((src, k) => (
        <Sequence key={k} from={k * DUR - CUT} durationInFrames={DUR + CUT}>
          <Shot src={src} />
        </Sequence>
      ))}
      {SHOTS.map((_, k) => (
        <Squares key={k} cut={k} d={((frame - k * DUR + HERO_FRAMES * 1.5) % HERO_FRAMES) - HERO_FRAMES / 2} />
      ))}
    </AbsoluteFill>
  );
};
