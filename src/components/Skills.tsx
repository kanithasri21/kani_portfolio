import { BrainCircuit, Code2, Globe, Wrench } from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolioData';

const GROUP_ICONS: Record<SkillGroup['category'], typeof Code2> = {
  Languages: Code2,
  'ML/AI': BrainCircuit,
  Web: Globe,
  Tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 bg-[#070c1a] border-b border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-teal-400">
            02 / Technical Stack
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Skills &amp; Capabilities
          </h2>
          <p className="mt-3 text-slate-400">
            Grouped across programming languages, machine learning frameworks, web technologies,
            and developer tooling.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.category];
            return (
              <div key={group.category} className="card-surface card-hover p-6 sm:p-7">
                <div className="flex items-start gap-3.5 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-teal-500/12 border border-teal-400/25 flex items-center justify-center text-teal-300 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{group.category}</h3>
                    <p className="text-sm text-slate-400 mt-0.5">{group.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-teal-400/40 transition-colors"
                    >
                      <span className="text-sm font-medium text-slate-100">{skill.name}</span>
                      {skill.level && (
                        <span className="text-[11px] font-mono text-teal-300/80 bg-teal-500/10 px-1.5 py-0.5 rounded">
                          {skill.level}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
