import { useMemo, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, Droplets, Sliders, X } from 'lucide-react';

interface HydroVisionDemoModalProps {
  open: boolean;
  onClose: () => void;
}

type ScenarioKey = 'normal' | 'monsoon' | 'dry';

const SCENARIOS: Record<
  ScenarioKey,
  { label: string; baseLevel: number; defaultRain: number; defaultInflow: number }
> = {
  normal: { label: 'Normal Flow', baseLevel: 4.2, defaultRain: 14, defaultInflow: 320 },
  monsoon: { label: 'Monsoon Surge', baseLevel: 6.4, defaultRain: 58, defaultInflow: 740 },
  dry: { label: 'Dry Baseline', baseLevel: 2.6, defaultRain: 4, defaultInflow: 140 },
};

export default function HydroVisionDemoModal({ open, onClose }: HydroVisionDemoModalProps) {
  const [scenario, setScenario] = useState<ScenarioKey>('monsoon');
  const [horizon, setHorizon] = useState<6 | 12 | 24>(12);
  const [rainfall, setRainfall] = useState<number>(SCENARIOS.monsoon.defaultRain);
  const [inflow, setInflow] = useState<number>(SCENARIOS.monsoon.defaultInflow);

  const handleScenarioChange = (key: ScenarioKey) => {
    setScenario(key);
    setRainfall(SCENARIOS[key].defaultRain);
    setInflow(SCENARIOS[key].defaultInflow);
  };

  const series = useMemo(() => {
    const base = SCENARIOS[scenario].baseLevel;
    const historyCount = 8;
    const forecastSteps = horizon === 6 ? 4 : horizon === 12 ? 6 : 8;

    const history = Array.from({ length: historyCount }, (_, i) => {
      const wave = Math.sin(i * 0.65) * 0.22;
      const trend = (i / historyCount) * 0.35;
      return Number((base + wave + trend).toFixed(2));
    });

    const lastHist = history[history.length - 1];
    const rainFactor = (rainfall / 100) * 1.45;
    const inflowFactor = (inflow / 1000) * 1.1;

    const forecast = Array.from({ length: forecastSteps }, (_, i) => {
      const stepRatio = (i + 1) / forecastSteps;
      const peakCurve = Math.sin(stepRatio * Math.PI * 0.78);
      const delta = (rainFactor + inflowFactor) * peakCurve - (scenario === 'dry' ? 0.15 : 0);
      return Number(Math.max(1.2, lastHist + delta * 0.85).toFixed(2));
    });

    const allValues = [...history, ...forecast];
    const peakLevel = Math.max(...forecast);
    const alertThreshold = 7.2;

    let risk: { label: string; color: string; bg: string } = {
      label: 'Normal',
      color: 'text-teal-300',
      bg: 'bg-teal-500/15 border-teal-400/30',
    };
    if (peakLevel >= alertThreshold) {
      risk = {
        label: 'Flood Warning',
        color: 'text-rose-300',
        bg: 'bg-rose-500/15 border-rose-400/35',
      };
    } else if (peakLevel >= 6.0) {
      risk = {
        label: 'Watch Advisory',
        color: 'text-amber-300',
        bg: 'bg-amber-500/15 border-amber-400/35',
      };
    }

    return { history, forecast, allValues, peakLevel, alertThreshold, risk };
  }, [scenario, horizon, rainfall, inflow]);

  if (!open) return null;

  // Build SVG coordinates
  const width = 560;
  const height = 210;
  const padX = 36;
  const padY = 22;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const minVal = 1.0;
  const maxVal = Math.max(9.0, Math.ceil(Math.max(...series.allValues) + 0.8));
  const totalPoints = series.history.length + series.forecast.length;

  const toX = (idx: number) => padX + (idx / (totalPoints - 1)) * plotW;
  const toY = (val: number) => padY + ((maxVal - val) / (maxVal - minVal)) * plotH;

  const historyPath = series.history
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(v).toFixed(1)}`)
    .join(' ');

  const splitIdx = series.history.length - 1;
  const forecastPath = [series.history[splitIdx], ...series.forecast]
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(splitIdx + i).toFixed(1)} ${toY(v).toFixed(1)}`)
    .join(' ');

  const thresholdY = toY(series.alertThreshold);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hydrovision-demo-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-[#0b1327] border border-teal-400/35 p-5 sm:p-7 shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-300">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 id="hydrovision-demo-title" className="text-xl font-bold text-white">
                  HydroVision AI — Interactive Forecast Preview
                </h3>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-400/25">
                  IEEE Paper Demo
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Interactive UI simulation of the LSTM + Flask hydrological forecasting pipeline
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close demo"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3.5 rounded-xl bg-slate-900/85 border border-slate-800">
            <p className="text-[11px] font-mono uppercase text-slate-400 mb-2">Scenario Preset</p>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleScenarioChange(key)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    scenario === key
                      ? 'bg-teal-500 text-slate-950 font-semibold'
                      : 'bg-slate-800 text-slate-300 hover:text-teal-300'
                  }`}
                >
                  {SCENARIOS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/85 border border-slate-800">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase text-slate-400 mb-2">
              <span className="flex items-center gap-1">
                <Sliders className="w-3 h-3 text-teal-400" /> Rainfall
              </span>
              <span className="text-teal-300">{rainfall} mm/hr</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={rainfall}
              onChange={(e) => setRainfall(Number(e.target.value))}
              className="w-full accent-teal-400 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/85 border border-slate-800">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase text-slate-400 mb-2">
              <span>Upstream Inflow</span>
              <span className="text-cyan-300">{inflow} m³/s</span>
            </div>
            <input
              type="range"
              min={80}
              max={1000}
              step={20}
              value={inflow}
              onChange={(e) => setInflow(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Horizon + Status Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400">Forecast Horizon:</span>
            {([6, 12, 24] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHorizon(h)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono border transition-colors ${
                  horizon === h
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                +{h}h
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="text-xs text-slate-300">
              Peak Forecast:{' '}
              <span className="font-mono font-bold text-white">{series.peakLevel} m</span>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${series.risk.bg} ${series.risk.color}`}
            >
              {series.risk.label === 'Normal' ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <AlertTriangle className="w-3.5 h-3.5" />
              )}
              {series.risk.label}
            </span>
          </div>
        </div>

        {/* SVG Chart */}
        <div className="mt-4 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Activity className="w-3.5 h-3.5 text-teal-400" />
              Water Level Time-Series (meters)
            </span>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-cyan-400 inline-block" /> Observed
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-teal-400 border-b border-dashed inline-block" /> LSTM
                Forecast
              </span>
              <span className="flex items-center gap-1.5 text-rose-300">
                <span className="w-3 h-0.5 bg-rose-400 inline-block" /> Alert (7.2m)
              </span>
            </div>
          </div>

          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
            {/* Horizontal grid */}
            {[2, 4, 6, 8].map((val) => {
              const y = toY(val);
              return (
                <g key={val}>
                  <line
                    x1={padX}
                    y1={y}
                    x2={width - padX}
                    y2={y}
                    stroke="rgba(148,163,184,0.12)"
                    strokeWidth="1"
                  />
                  <text
                    x={padX - 8}
                    y={y + 4}
                    textAnchor="end"
                    fill="#94a3b8"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {val}m
                  </text>
                </g>
              );
            })}

            {/* Alert Threshold */}
            <line
              x1={padX}
              y1={thresholdY}
              x2={width - padX}
              y2={thresholdY}
              stroke="rgba(251, 113, 133, 0.55)"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />

            {/* Split line between observed & forecast */}
            <line
              x1={toX(splitIdx)}
              y1={padY}
              x2={toX(splitIdx)}
              y2={height - padY}
              stroke="rgba(45, 212, 191, 0.25)"
              strokeDasharray="3 3"
              strokeWidth="1"
            />

            {/* Observed line */}
            <path
              d={historyPath}
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* LSTM Forecast line */}
            <path
              d={forecastPath}
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />

            {/* Forecast points */}
            {series.forecast.map((v, i) => (
              <circle
                key={i}
                cx={toX(splitIdx + 1 + i)}
                cy={toY(v)}
                r="3.5"
                fill="#0b1327"
                stroke="#2dd4bf"
                strokeWidth="2"
              />
            ))}
          </svg>
        </div>

        {/* Footer note */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            Architecture: <strong className="text-slate-200">Stacked LSTM → Flask REST API</strong>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
