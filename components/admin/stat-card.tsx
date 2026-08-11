import type { Icon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"

const accents = {
  violet: {
    icon: "text-violet-400",
    box: "bg-violet-500/10 border-violet-500/20",
  },
  amber: {
    icon: "text-amber-400",
    box: "bg-amber-500/10 border-amber-500/20",
  },
  emerald: {
    icon: "text-emerald-400",
    box: "bg-emerald-500/10 border-emerald-500/20",
  },
  sky: {
    icon: "text-sky-400",
    box: "bg-sky-500/10 border-sky-500/20",
  },
}

interface StatCardProps {
  icon: Icon
  label: string
  value: number | string
  hint?: string
  accent?: keyof typeof accents
}

export function StatCard({
  icon: IconComp,
  label,
  value,
  hint,
  accent = "violet",
}: StatCardProps) {
  const style = accents[accent]
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-zinc-900/50 border border-white/[0.06] backdrop-blur-xl p-5 transition-all duration-500 hover:border-white/[0.12] hover:bg-zinc-900/70">
      <div className="flex items-start justify-between mb-4">
        <div
          className={cn(
            "w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-500 group-hover:scale-110",
            style.box
          )}
        >
          <IconComp className={cn("w-5 h-5", style.icon)} weight="fill" />
        </div>
      </div>
      <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
      <p className="text-sm text-zinc-400 mt-1">{label}</p>
      {hint && <p className="text-xs text-zinc-500 mt-1">{hint}</p>}
    </div>
  )
}
