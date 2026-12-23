import { speed } from "@/lib/speed";

const rows = [
  { label: "Old site", seconds: speed.oldSeconds, text: `${speed.oldSeconds} seconds`, fill: "bg-[#9ca3af]" },
  { label: "New site", seconds: speed.newSeconds, text: `Under ${speed.newSeconds} seconds`, fill: "bg-brand" },
];

export default function SpeedBars() {
  return (
    <figure>
      <figcaption className="text-lg font-semibold">Time until the main photo appears on a phone with a weak signal</figcaption>
      <div className="mt-6 space-y-5">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex justify-between gap-4">
              <span>{r.label}</span>
              <span className="font-semibold whitespace-nowrap tabular-nums">{r.text}</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-xs bg-line">
              <div className={`h-full ${r.fill}`} style={{ width: `${(r.seconds / speed.oldSeconds) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
