
// Grain noise
// Generated from : https://lumisphere.app/noise-texture-generator
// Encoded by : https://yoksel.github.io/url-encoder/

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='480' height='480' viewBox='0 0 480 480'%3E%3Cfilter id='ls-noise' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.5175' numOctaves='6' seed='14' stitchTiles='stitch' result='t'/%3E%3CfeColorMatrix in='t' type='luminanceToAlpha' result='a'/%3E%3CfeFlood flood-color='%23ffffff' result='c'/%3E%3CfeComposite in='c' in2='a' operator='in'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23ls-noise)' opacity='1'/%3E%3C/svg%3E")`;

export default function GrainyRadial() {
  return (
    <div
      className="pointer-events-none -z-10 fixed inset-0 bg-zinc-950"
      style={{
        backgroundImage: [
          GRAIN,
          "radial-gradient(ellipse 120% 120% at 0% 0%, #18181a 0%, #101012 35%, #09090b 70%, #050506 100%)",
        ].join(", "),
        backgroundSize: "280px 280px, 100% 100%, 100% 100%",
        backgroundRepeat: "repeat, no-repeat, no-repeat",
        backgroundBlendMode: "soft-light, normal, normal",
      }}
    />
  );
}