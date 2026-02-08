import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, TrendingUp, ArrowUpRight } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// ─── DATA ───────────────────────────────────────────────────────

const objectiveMastery = [
  [85, 92, 78, 88, 95, 72, 89],
  [90, 85, 82, 91, 88, 84, 87],
  [75, 88, 94, 79, 86, 92, 81],
  [88, 91, 85, 90, 83, 0, 0],
  [82, 76, 89, 85, 91, 0, 0],
];

const studentUnitData = [
  { name: 'Emma Wilson',   units: [95, 88, 72, 91, 85] },
  { name: 'Liam Parker',   units: [82, 94, 87, 76, 90] },
  { name: 'Ava Chen',      units: [88, 79, 93, 85, 81] },
  { name: 'Noah Garcia',   units: [91, 86, 84, 92, 78] },
  { name: 'Sophia Kim',    units: [78, 91, 88, 83, 95] },
  { name: 'Mason Davis',   units: [85, 72, 90, 88, 82] },
  { name: 'Isabella Patel',units: [93, 87, 81, 79, 91] },
  { name: 'Ethan Brown',   units: [76, 83, 95, 90, 84] },
];

const engagementWeeks = [
  { week: 'Week 1', value: 52 },
  { week: 'Week 2', value: 58 },
  { week: 'Week 3', value: 63 },
  { week: 'Week 4', value: 68 },
  { week: 'Week 5', value: 64 },
  { week: 'Week 6', value: 72 },
  { week: 'Week 7', value: 78 },
  { week: 'Week 8', value: 75 },
  { week: 'Week 9', value: 82 },
  { week: 'Week 10', value: 87 },
];

const performanceTrend = [
  { week: 'W1', score: 72 },
  { week: 'W2', score: 74 },
  { week: 'W3', score: 76 },
  { week: 'W4', score: 79 },
  { week: 'W5', score: 78 },
  { week: 'W6', score: 82 },
  { week: 'W7', score: 85 },
  { week: 'W8', score: 87 },
];

const performanceBars = [
  { label: 'Your Class', value: 87, color: '#6366F1' },
  { label: 'School Avg', value: 72, color: '#8B5CF6' },
  { label: 'District Avg', value: 68, color: '#A78BFA' },
  { label: 'Top 10%', value: 94, color: '#4F46E5' },
];

// ─── HELPERS ────────────────────────────────────────────────────

function getCellColor(value: number): string {
  if (value === 0) return 'bg-transparent';
  if (value >= 90) return 'bg-[#6DD5C8]';        // teal/mint for 90%+
  if (value >= 80) return 'bg-[#7C6DD8]';         // medium purple 80-89%
  if (value >= 70) return 'bg-[#9B7FE6]';         // lighter purple 70-79%
  return 'bg-[#D4B5F0]';                          // light lavender <70%
}

function getCellTextColor(value: number): string {
  if (value === 0) return 'text-transparent';
  if (value >= 90) return 'text-teal-950';
  return 'text-white';
}

function getGridCellColor(value: number): string {
  if (value >= 90) return 'bg-[#7DD8CC]';
  if (value >= 80) return 'bg-[#7C6DD8]';
  if (value >= 70) return 'bg-[#9B80E8]';
  return 'bg-[#D4B5F0]';
}

// ─── SUB-TABS ───────────────────────────────────────────────────

type SubTab = 'mastery' | 'engagement' | 'performance';

// ─── COMPONENT ──────────────────────────────────────────────────

export default function MasteryDashboard() {
  const [subTab, setSubTab] = useState<SubTab>('mastery');
  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null);

  const currentDate = new Date();
  const weekStart = new Date(currentDate);
  weekStart.setDate(currentDate.getDate() - currentDate.getDay() + 1);
  const formattedWeek = weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div className="space-y-6">
      {/* ── HERO CARD: Mastery Dashboard Overview ─────────────── */}
      <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-white to-purple-50/50 dark:from-card dark:to-purple-950/20">
        <CardContent className="p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Mastery Dashboard</h2>
              <p className="text-muted-foreground text-sm mt-0.5">Week of {formattedWeek}</p>
            </div>
            <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 gap-1.5 px-3 py-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              LIVE
            </Badge>
          </div>

          {/* Heatmap: Student Mastery by Objective */}
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Student Mastery by Objective
            </p>
            <div className="relative">
              <div className="grid gap-1.5">
                {objectiveMastery.map((row, ri) => (
                  <div key={ri} className="flex gap-1.5">
                    {row.map((val, ci) => (
                      val > 0 ? (
                        <div
                          key={ci}
                          className={`relative flex items-center justify-center rounded-lg h-10 flex-1 font-semibold text-sm transition-all duration-150 cursor-default
                            ${getCellColor(val)} ${getCellTextColor(val)}
                            hover:scale-105 hover:shadow-md hover:z-10`}
                          onMouseEnter={() => setHoveredCell({ row: ri, col: ci })}
                          onMouseLeave={() => setHoveredCell(null)}
                        >
                          {val}%
                        </div>
                      ) : (
                        <div key={ci} className="flex-1" />
                      )
                    ))}
                  </div>
                ))}
              </div>

              {/* AI Insight tooltip */}
              <div className="absolute -bottom-2 right-0 translate-y-full z-20">
                <div className="bg-white dark:bg-popover border shadow-xl rounded-xl px-4 py-3 flex items-start gap-3 max-w-[260px]">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-xs">AI Insight</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      Adding visual models here improved mastery by 22%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lesson Performance Trend (mini chart) */}
          <div className="mt-16 mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Lesson Performance Trend
            </p>
            <div className="h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceTrend}>
                  <defs>
                    <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#6366F1"
                    strokeWidth={2.5}
                    fill="url(#trendFill)"
                    dot={false}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: '8px', fontSize: '12px' }}
                    formatter={(v: number) => [`${v}%`, 'Score']}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Big Stats */}
          <div className="grid grid-cols-3 divide-x divide-border">
            <div className="text-center px-4 py-2">
              <p className="text-4xl lg:text-5xl font-bold tracking-tight">87%</p>
              <p className="text-sm text-muted-foreground mt-1">Avg Mastery</p>
              <p className="text-xs text-emerald-600 font-medium mt-0.5 flex items-center justify-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> +5%
              </p>
            </div>
            <div className="text-center px-4 py-2">
              <p className="text-4xl lg:text-5xl font-bold tracking-tight">94%</p>
              <p className="text-sm text-muted-foreground mt-1">Engagement</p>
              <p className="text-xs text-emerald-600 font-medium mt-0.5 flex items-center justify-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> +12%
              </p>
            </div>
            <div className="text-center px-4 py-2">
              <p className="text-4xl lg:text-5xl font-bold tracking-tight">91%</p>
              <p className="text-sm text-muted-foreground mt-1">Completion</p>
              <p className="text-xs text-emerald-600 font-medium mt-0.5 flex items-center justify-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> +8%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── DETAIL TABS: Mastery / Engagement / Performance ──── */}
      <Card className="overflow-hidden border-0 shadow-lg">
        <CardContent className="p-0">
          {/* Tab Switcher */}
          <div className="flex items-center gap-1 p-4 pb-0">
            {(['mastery', 'engagement', 'performance'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSubTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 capitalize ${
                  subTab === tab
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* ── Mastery Sub-Tab ── */}
            {subTab === 'mastery' && (
              <div>
                {/* Student x Unit Grid */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr>
                        <th className="text-left text-sm font-medium text-muted-foreground pb-4 pr-4 w-32" />
                        {['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4', 'Unit 5'].map((unit) => (
                          <th key={unit} className="text-center text-sm font-medium text-muted-foreground pb-4 px-2">
                            {unit}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {studentUnitData.map((student, si) => (
                        <tr key={si}>
                          <td className="text-sm font-medium text-foreground py-2 pr-4 whitespace-nowrap">
                            {student.name}
                          </td>
                          {student.units.map((val, ui) => (
                            <td key={ui} className="p-1.5">
                              <div
                                className={`flex items-center justify-center rounded-lg h-12 font-bold text-sm transition-all duration-150
                                  ${getGridCellColor(val)} ${val >= 90 ? 'text-teal-950' : 'text-white'}
                                  hover:scale-105 hover:shadow-md`}
                              >
                                {val}%
                              </div>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Legend */}
                <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-[#7DD8CC]" />
                    <span className="text-xs text-muted-foreground">90%+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-[#7C6DD8]" />
                    <span className="text-xs text-muted-foreground">80–89%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-[#9B80E8]" />
                    <span className="text-xs text-muted-foreground">70–79%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-[#D4B5F0]" />
                    <span className="text-xs text-muted-foreground">&lt;70%</span>
                  </div>
                </div>
              </div>
            )}

            {/* ── Engagement Sub-Tab ── */}
            {subTab === 'engagement' && (
              <div>
                <div className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={engagementWeeks}>
                      <defs>
                        <linearGradient id="engFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#60C5F1" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#60C5F1" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                      <XAxis
                        dataKey="week"
                        tick={{ fontSize: 12, fill: '#9CA3AF' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[40, 100]}
                        tick={{ fontSize: 12, fill: '#9CA3AF' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{ borderRadius: '10px', fontSize: '13px', border: '1px solid #e5e7eb' }}
                        formatter={(v: number) => [`${v}%`, 'Engagement']}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#60C5F1"
                        strokeWidth={3}
                        fill="url(#engFill)"
                        dot={{ r: 5, fill: '#fff', stroke: '#60C5F1', strokeWidth: 2 }}
                        activeDot={{ r: 7, fill: '#60C5F1', stroke: '#fff', strokeWidth: 2 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-center text-sm text-muted-foreground mt-4">
                  Engagement increased <span className="text-emerald-600 font-semibold">35%</span> over 10 weeks
                </p>
              </div>
            )}

            {/* ── Performance Sub-Tab ── */}
            {subTab === 'performance' && (
              <div className="space-y-5">
                {performanceBars.map((bar) => (
                  <div key={bar.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium">{bar.label}</span>
                      <span className="text-sm font-bold">{bar.value}%</span>
                    </div>
                    <div className="h-4 bg-muted/40 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: `${bar.value}%`,
                          backgroundColor: bar.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
                <p className="text-center text-sm text-muted-foreground mt-6 pt-4 border-t">
                  Performance compared to similar demographics
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}



