import { ChangeEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Leaf,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';

interface PlantDiseaseDemoModalProps {
  open: boolean;
  onClose: () => void;
}

interface SampleLeaf {
  id: string;
  crop: string;
  label: string;
  predictedClass: string;
  healthy: boolean;
  confidence: number;
  inferenceMs: number;
  top3: { name: string; prob: number }[];
  action: string;
  spotColor: string;
  leafColor: string;
}

const SAMPLE_LEAVES: SampleLeaf[] = [
  {
    id: 'tomato-early-blight',
    crop: 'Tomato',
    label: 'Tomato — Early Blight',
    predictedClass: 'Tomato___Early_blight',
    healthy: false,
    confidence: 91.4,
    inferenceMs: 38,
    top3: [
      { name: 'Tomato___Early_blight', prob: 91.4 },
      { name: 'Tomato___Target_Spot', prob: 5.2 },
      { name: 'Tomato___Septoria_leaf_spot', prob: 2.1 },
    ],
    action:
      'Remove lower infected leaves, avoid overhead irrigation, and apply copper-based or chlorothalonil fungicide.',
    spotColor: '#d97706',
    leafColor: '#15803d',
  },
  {
    id: 'potato-late-blight',
    crop: 'Potato',
    label: 'Potato — Late Blight',
    predictedClass: 'Potato___Late_blight',
    healthy: false,
    confidence: 89.8,
    inferenceMs: 41,
    top3: [
      { name: 'Potato___Late_blight', prob: 89.8 },
      { name: 'Potato___Early_blight', prob: 6.4 },
      { name: 'Tomato___Late_blight', prob: 2.3 },
    ],
    action:
      'Isolate affected plants immediately, reduce leaf wetness, and apply recommended systemic fungicide.',
    spotColor: '#78350f',
    leafColor: '#166534',
  },
  {
    id: 'apple-scab',
    crop: 'Apple',
    label: 'Apple — Apple Scab',
    predictedClass: 'Apple___Apple_scab',
    healthy: false,
    confidence: 90.6,
    inferenceMs: 36,
    top3: [
      { name: 'Apple___Apple_scab', prob: 90.6 },
      { name: 'Apple___Black_rot', prob: 5.7 },
      { name: 'Apple___Cedar_apple_rust', prob: 2.4 },
    ],
    action:
      'Prune canopy for better airflow, clear fallen leaves, and schedule preventive fungicide spray.',
    spotColor: '#713f12',
    leafColor: '#16a34a',
  },
  {
    id: 'corn-healthy',
    crop: 'Corn (Maize)',
    label: 'Corn — Healthy Leaf',
    predictedClass: 'Corn_(maize)___healthy',
    healthy: true,
    confidence: 94.2,
    inferenceMs: 34,
    top3: [
      { name: 'Corn_(maize)___healthy', prob: 94.2 },
      { name: 'Corn_(maize)___Northern_Leaf_Blight', prob: 3.1 },
      { name: 'Corn_(maize)___Common_rust', prob: 1.5 },
    ],
    action:
      'No disease lesions detected. Continue standard nutrient and irrigation schedule.',
    spotColor: '#22c55e',
    leafColor: '#22c55e',
  },
];

export default function PlantDiseaseDemoModal({ open, onClose }: PlantDiseaseDemoModalProps) {
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_LEAVES[0].id);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');

  const activeSample =
    SAMPLE_LEAVES.find((item) => item.id === selectedId) ?? SAMPLE_LEAVES[0];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="plant-demo-title"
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
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 id="plant-demo-title" className="text-xl font-bold text-white">
                  Plant Disease Detection — Interactive Preview
                </h3>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-400/25">
                  45 Classes • ~90% Val Acc.
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Interactive UI simulation of MobileNetV2 transfer-learning classification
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

        {/* Sample Selector + Upload */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_LEAVES.map((sample) => {
              const isSelected = selectedId === sample.id && !uploadedPreview;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(sample.id);
                    setUploadedPreview(null);
                    setUploadedFileName('');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-teal-500 text-slate-950 font-semibold'
                      : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-teal-400/40 hover:text-teal-300'
                  }`}
                >
                  {sample.label}
                </button>
              );
            })}
          </div>

          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-500/25 cursor-pointer transition-colors">
            <Upload className="w-3.5 h-3.5" />
            Test Your Image
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Main Preview + Inference Grid */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Leaf Visual Box */}
          <div className="md:col-span-5 rounded-xl bg-slate-950/85 border border-slate-800 p-4 flex flex-col items-center justify-center relative overflow-hidden">
            <span className="absolute top-3 left-3 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
              Input: 224×224 RGB
            </span>

            {uploadedPreview ? (
              <div className="mt-4 flex flex-col items-center">
                <img
                  src={uploadedPreview}
                  alt="Uploaded leaf sample"
                  className="w-44 h-44 object-cover rounded-xl border border-teal-400/40 shadow-lg"
                />
                <p className="mt-2.5 text-xs text-slate-400 truncate max-w-[180px]">
                  {uploadedFileName}
                </p>
              </div>
            ) : (
              <div className="mt-4 flex flex-col items-center">
                <svg viewBox="0 0 180 180" className="w-44 h-44">
                  <rect
                    x="10"
                    y="10"
                    width="160"
                    height="160"
                    rx="16"
                    fill="#0f172a"
                    stroke="rgba(45,212,191,0.25)"
                  />
                  {/* Stylized Leaf */}
                  <path
                    d="M90 28 C132 45 144 95 90 148 C36 95 48 45 90 28 Z"
                    fill={activeSample.leafColor}
                    fillOpacity="0.85"
                    stroke="#86efac"
                    strokeWidth="1.5"
                  />
                  {/* Leaf Vein */}
                  <line
                    x1="90"
                    y1="34"
                    x2="90"
                    y2="152"
                    stroke="#bbf7d0"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line x1="90" y1="68" x2="112" y2="56" stroke="#bbf7d0" strokeWidth="1.2" />
                  <line x1="90" y1="90" x2="66" y2="76" stroke="#bbf7d0" strokeWidth="1.2" />
                  <line x1="90" y1="108" x2="114" y2="94" stroke="#bbf7d0" strokeWidth="1.2" />

                  {/* Disease spots if infected */}
                  {!activeSample.healthy && (
                    <g>
                      <circle cx="72" cy="70" r="8" fill={activeSample.spotColor} opacity="0.9" />
                      <circle cx="106" cy="84" r="10" fill={activeSample.spotColor} opacity="0.88" />
                      <circle cx="80" cy="108" r="7" fill={activeSample.spotColor} opacity="0.85" />
                      <circle cx="102" cy="116" r="5.5" fill={activeSample.spotColor} opacity="0.9" />
                    </g>
                  )}
                </svg>
                <p className="mt-1 text-xs font-mono text-slate-400">
                  Sample: {activeSample.crop}
                </p>
              </div>
            )}
          </div>

          {/* Prediction Results */}
          <div className="md:col-span-7 space-y-4">
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase text-teal-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Predicted Class (1 of 45)
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                    activeSample.healthy
                      ? 'bg-teal-500/15 text-teal-300 border-teal-400/30'
                      : 'bg-amber-500/15 text-amber-300 border-amber-400/30'
                  }`}
                >
                  {activeSample.healthy ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5" />
                  )}
                  {activeSample.healthy ? 'Healthy' : 'Disease Detected'}
                </span>
              </div>

              <p className="mt-2 text-lg font-bold font-mono text-white break-all">
                {activeSample.predictedClass}
              </p>

              <div className="mt-2 flex items-center gap-4 text-xs text-slate-400">
                <span>
                  Confidence:{' '}
                  <strong className="text-teal-300 font-mono">{activeSample.confidence}%</strong>
                </span>
                <span className="flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  Inference: <strong className="text-slate-200">{activeSample.inferenceMs}ms</strong>
                </span>
              </div>
            </div>

            {/* Top-3 Softmax Probabilities */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
              <p className="text-[11px] font-mono uppercase text-slate-400">
                Top-3 Softmax Class Probabilities
              </p>
              {activeSample.top3.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-200 truncate pr-2">{item.name}</span>
                    <span className="font-mono text-teal-300 shrink-0">{item.prob}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-400 transition-all duration-500"
                      style={{ width: `${item.prob}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Actionable Note */}
            <div className="p-3.5 rounded-xl bg-teal-500/8 border border-teal-400/25 text-xs text-slate-300 leading-relaxed">
              <span className="font-semibold text-teal-300">Recommended Action: </span>
              {activeSample.action}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            Backbone: <strong className="text-slate-200">MobileNetV2 (TensorFlow / Keras)</strong>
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
