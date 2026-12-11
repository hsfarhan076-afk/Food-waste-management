import { useState } from 'react';
import { Award, HeartHandshake, Leaf, TrendingDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { computeWasteReport } from '../utils/foodLogic';

export function ReportsPage() {
  const { foodItems, donations } = useApp();
  const report = computeWasteReport(foodItems, donations);
  const [selectedMonth, setSelectedMonth] = useState(
    report.monthlyTrends[report.monthlyTrends.length - 1].month,
  );

  const maxMonthlyValue = Math.max(
    ...report.monthlyTrends.map((m) => Math.max(m.savedKg, m.wastedKg)),
    20,
  );

  const activePoint =
    report.monthlyTrends.find((m) => m.month === selectedMonth) ||
    report.monthlyTrends[report.monthlyTrends.length - 1];

  // Donut chart math
  const totalKg = report.totalSavedKg + report.totalWastedKg;
  const savedPct = totalKg > 0 ? (report.totalSavedKg / totalKg) * 100 : 100;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const savedStroke = (savedPct / 100) * circumference;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="pb-8 border-b border-[#E2EBE5]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2E1D] tracking-tight">
          Waste Reports &amp; Impact Statistics
        </h1>
        <p className="mt-1.5 text-sm text-[#445C4E]">
          Measure how much food has been saved, donated, and prevented from going to landfill.
        </p>
      </div>

      {/* Primary KPI Cards */}
      <section aria-label="Waste Reduction Key Figures" className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-xl border border-[#E2EBE5] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#445C4E]">Total Food Saved</span>
            <span className="w-9 h-9 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center">
              <Leaf className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold text-[#15803D] font-mono tabular-nums">
            {report.totalSavedKg} kg
          </p>
          <p className="mt-1 text-xs text-[#546E5F]">
            {report.totalSavedItems} tracked batches rescued
          </p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2EBE5] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#445C4E]">Total Food Wasted</span>
            <span className="w-9 h-9 rounded-lg bg-red-50 text-red-700 flex items-center justify-center">
              <TrendingDown className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold text-red-700 font-mono tabular-nums">
            {report.totalWastedKg} kg
          </p>
          <p className="mt-1 text-xs text-[#546E5F]">
            {report.totalWastedItems} expired or disposed items
          </p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2EBE5] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#445C4E]">Donations Completed</span>
            <span className="w-9 h-9 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center">
              <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold text-[#0F2E1D] font-mono tabular-nums">
            {report.donationsCompleted}
          </p>
          <p className="mt-1 text-xs text-[#546E5F]">
            Verified handoffs to local food hubs
          </p>
        </div>

        <div className="bg-white rounded-xl border border-[#E2EBE5] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#445C4E]">Waste Reduction Rate</span>
            <span className="w-9 h-9 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center">
              <Award className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold text-[#0F2E1D] font-mono tabular-nums">
            {report.wasteReductionRate}%
          </p>
          <p className="mt-1 text-xs text-[#546E5F]">
            {report.co2AvoidedKg} kg CO₂e avoided
          </p>
        </div>
      </section>

      {/* Charts Section */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Monthly Saved vs Wasted Grouped Bar Chart */}
        <section className="lg:col-span-8 bg-white rounded-xl border border-[#E2EBE5] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2EBE5]">
            <div>
              <h2 className="text-lg font-bold text-[#0F2E1D]">Monthly Food Saved vs. Wasted</h2>
              <p className="text-xs text-[#546E5F] mt-0.5">
                Select any month below to inspect exact weight rescued and donated (kg)
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#445C4E]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#15803D]" aria-hidden="true" />
                Food Saved
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#DC2626]" aria-hidden="true" />
                Food Wasted
              </span>
            </div>
          </div>

          {/* Interactive Bar Chart */}
          <div className="mt-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-4 bottom-8 flex flex-col justify-between"
              >
                <div className="border-t border-dashed border-[#E8EFEA]" />
                <div className="border-t border-dashed border-[#E8EFEA]" />
                <div className="border-t border-dashed border-[#E8EFEA]" />
              </div>

              <div className="relative grid grid-cols-6 gap-2 sm:gap-4 items-end h-56 pt-4">
                {report.monthlyTrends.map((point) => {
                  const savedHeightPct = Math.round((point.savedKg / maxMonthlyValue) * 100);
                  const wastedHeightPct = Math.round((point.wastedKg / maxMonthlyValue) * 100);
                  const isSelected = point.month === activePoint.month;

                  return (
                    <button
                      key={point.month}
                      type="button"
                      onClick={() => setSelectedMonth(point.month)}
                      aria-label={`Inspect ${point.month}: ${point.savedKg} kg saved, ${point.wastedKg} kg wasted`}
                      className={`flex flex-col items-center h-full justify-end p-2 rounded-lg transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#F3FAF5] ring-1 ring-[#15803D]/30' : 'hover:bg-[#F7FAF8]'
                      }`}
                    >
                      <div className="w-full flex items-end justify-center gap-1.5 sm:gap-2 h-40">
                        <div className="w-6 sm:w-8 h-full flex flex-col items-center justify-end gap-1">
                          <span className="text-[10px] font-mono tabular-nums text-[#166534] font-medium">
                            {point.savedKg}
                          </span>
                          <div
                            className="w-full rounded-t-md bg-[#15803D] transition-all duration-200"
                            style={{ height: `${Math.max(10, Math.min(84, savedHeightPct))}%` }}
                          />
                        </div>
                        <div className="w-6 sm:w-8 h-full flex flex-col items-center justify-end gap-1">
                          <span className="text-[10px] font-mono tabular-nums text-red-700 font-medium">
                            {point.wastedKg}
                          </span>
                          <div
                            className="w-full rounded-t-md bg-[#DC2626]/85 transition-all duration-200"
                            style={{ height: `${Math.max(8, Math.min(84, wastedHeightPct))}%` }}
                          />
                        </div>
                      </div>
                      <span
                        className={`mt-2.5 text-xs font-semibold whitespace-nowrap ${
                          isSelected ? 'text-[#0F2E1D]' : 'text-[#546E5F]'
                        }`}
                      >
                        {point.month === 'Dec' ? 'Dec (MTD)' : point.month}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Month Readout */}
            <div className="mt-5 pt-4 border-t border-[#E2EBE5] grid grid-cols-3 gap-4 text-center sm:text-left">
              <div>
                <p className="text-xs text-[#546E5F]">{activePoint.month} Saved</p>
                <p className="mt-0.5 text-base font-bold font-mono tabular-nums text-[#15803D]">
                  {activePoint.savedKg} kg
                </p>
              </div>
              <div>
                <p className="text-xs text-[#546E5F]">{activePoint.month} Donated</p>
                <p className="mt-0.5 text-base font-bold font-mono tabular-nums text-[#0F2E1D]">
                  {activePoint.donatedKg} kg
                </p>
              </div>
              <div>
                <p className="text-xs text-[#546E5F]">{activePoint.month} Wasted</p>
                <p className="mt-0.5 text-base font-bold font-mono tabular-nums text-red-700">
                  {activePoint.wastedKg} kg
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ratio Donut Chart */}
        <section className="lg:col-span-4 bg-white rounded-xl border border-[#E2EBE5] p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#0F2E1D]">Saved vs. Wasted Ratio</h2>
            <p className="text-xs text-[#546E5F] mt-0.5">
              Share of tracked food weight successfully rescued
            </p>
          </div>

          <div className="my-6 flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 150 150"
              className="w-44 h-44"
              role="img"
              aria-label={`${report.wasteReductionRate}% of food saved versus ${100 - report.wasteReductionRate}% wasted`}
            >
              <circle
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke="#FEE2E2"
                strokeWidth="18"
              />
              <circle
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke="#15803D"
                strokeWidth="18"
                strokeDasharray={`${savedStroke} ${circumference}`}
                strokeLinecap="round"
                transform="rotate(-90 75 75)"
              />
              <text
                x="75"
                y="72"
                textAnchor="middle"
                className="fill-[#0F2E1D] font-bold font-mono"
                fontSize="24"
              >
                {report.wasteReductionRate}%
              </text>
              <text
                x="75"
                y="92"
                textAnchor="middle"
                className="fill-[#546E5F]"
                fontSize="11"
              >
                Food Saved
              </text>
            </svg>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#E2EBE5] text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#445C4E]">Rescued &amp; Donated</span>
              <span className="font-mono font-semibold tabular-nums text-[#15803D]">
                {report.totalSavedKg} kg
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#445C4E]">Spoiled / Wasted</span>
              <span className="font-mono font-semibold tabular-nums text-red-700">
                {report.totalWastedKg} kg
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Category Performance Table */}
      <section className="mt-8 bg-white rounded-xl border border-[#E2EBE5] overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E2EBE5]">
          <h2 className="text-lg font-bold text-[#0F2E1D]">Inventory &amp; Savings by Category</h2>
          <p className="text-xs text-[#546E5F] mt-0.5">
            Track which categories perform best and where spoilage occurs most frequently
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2EBE5] bg-[#F7FAF8] text-xs font-semibold text-[#445C4E]">
                <th className="py-3 px-6">Category</th>
                <th className="py-3 px-4 text-right">Active Fresh</th>
                <th className="py-3 px-4 text-right">Saved / Donated</th>
                <th className="py-3 px-4 text-right">Expired / Wasted</th>
                <th className="py-3 px-6">Utilization Bar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2EBE5] text-sm">
              {report.categoryBreakdown.map((row) => {
                const denom = row.saved + row.wasted + row.active;
                const savedRatio = denom > 0 ? Math.round(((row.saved + row.active) / denom) * 100) : 100;
                return (
                  <tr key={row.category} className="hover:bg-[#F7FAF8]/70">
                    <td className="py-3.5 px-6 font-semibold text-[#0F2E1D]">{row.category}</td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#2A4235]">
                      {row.active}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#15803D] font-semibold">
                      {row.saved}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-red-700">
                      {row.wasted}
                    </td>
                    <td className="py-3.5 px-6 w-56">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 rounded-full bg-red-100 overflow-hidden">
                          <div
                            className="h-full bg-[#15803D] rounded-full"
                            style={{ width: `${savedRatio}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono tabular-nums text-[#445C4E] w-10 text-right">
                          {savedRatio}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
