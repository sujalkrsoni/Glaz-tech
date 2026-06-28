import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  color: string; // Tailwind gradient e.g. "from-blue-500 to-blue-700"
  prefix?: string;
  suffix?: string;
  trend?: "up" | "down";
  value: number | string;
  icon: React.ElementType;
  trendValue?: number | string;
}

const normalizeTrend = (input: number | string | undefined) => {
  if (input === undefined || input === null) return null;
  const numeric =
    typeof input === "number"
      ? input
      : Number(String(input).replace(/[^\d.-]/g, ""));
  return Number.isFinite(numeric) ? numeric : null;
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  trend,
  color,
  trendValue,
  icon: Icon,
  prefix = "",
  suffix = "",
}) => {
  const parsedTrend = normalizeTrend(trendValue);
  const showMeter = parsedTrend !== null;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <div
        className={`absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-20 bg-gradient-to-br ${color}`}
      />
      <div className="relative p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <p className="text-xs uppercase tracking-wide text-gray-500">
              {title}
            </p>
            <p className="text-3xl font-semibold text-slate-900 leading-tight">
              {prefix}
              {typeof value === "number" ? value.toLocaleString() : value}
              {suffix}
            </p>
          </div>

          <div className={`p-3 rounded-xl bg-gradient-to-br ${color} shadow`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {trend && (
            <div
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                trend === "up"
                  ? "bg-green-50 text-green-700"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              {trend === "up" ? (
                <TrendingUp className="w-3.5 h-3.5" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5" />
              )}
              {trendValue}
              {parsedTrend !== null ? "%" : ""}
            </div>
          )}
        </div>

        {showMeter && (
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.min(Math.max(parsedTrend ?? 0, 0), 120)}%`,
                  backgroundImage: `linear-gradient(to right, var(--tw-gradient-from), var(--tw-gradient-to))`,
                  // fallback color if gradient classes are missing
                  backgroundColor: "rgba(37, 99, 235, 0.7)",
                }}
              />
            </div>
            <span className="font-medium text-slate-700">
              {Math.round(parsedTrend!)}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
