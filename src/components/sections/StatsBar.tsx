import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { stats } from "@/data/experience";

export default function StatsBar() {
  return (
    <section className="relative border-y border-white/[0.06] bg-[#0a0a12]/60 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
