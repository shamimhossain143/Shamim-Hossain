import React from 'react';
import {
  Wrench,
  Film,
  Palette,
  Briefcase,
  Sparkles,
  Sliders,
  CheckCircle2,
  ExternalLink,
  Laptop
} from 'lucide-react';
import { ThemeMode, SoftwareCategoryGroup } from '../types';
import { SoftwareLogo } from './SoftwareLogo';

interface SoftwareToolsSectionProps {
  theme: ThemeMode;
  softwareCategories: SoftwareCategoryGroup[];
}

export const SoftwareToolsSection: React.FC<SoftwareToolsSectionProps> = ({
  theme,
  softwareCategories
}) => {
  // Category badge & accent styling
  const getCategoryConfig = (category: string) => {
    switch (category) {
      case 'Video Editing':
        return {
          icon: <Film className="w-4 h-4 text-purple-700 dark:text-purple-300" />,
          badgeClass: 'glass-purple font-bold',
          accentGradient: 'from-purple-500/20 via-indigo-500/5 to-transparent',
          topBorder: 'border-t-purple-600'
        };
      case 'Graphic Design':
        return {
          icon: <Palette className="w-4 h-4 text-sky-700 dark:text-sky-300" />,
          badgeClass: 'glass-sky font-bold',
          accentGradient: 'from-sky-500/20 via-blue-500/5 to-transparent',
          topBorder: 'border-t-sky-600'
        };
      case 'Productivity & Office':
        return {
          icon: <Briefcase className="w-4 h-4 text-emerald-700 dark:text-emerald-300" />,
          badgeClass: 'glass-emerald font-bold',
          accentGradient: 'from-emerald-500/20 via-teal-500/5 to-transparent',
          topBorder: 'border-t-emerald-600'
        };
      case 'AI & Creative Tools':
        return {
          icon: <Sparkles className="w-4 h-4 text-fuchsia-700 dark:text-fuchsia-300" />,
          badgeClass: 'glass-fuchsia font-bold',
          accentGradient: 'from-fuchsia-500/20 via-pink-500/5 to-transparent',
          topBorder: 'border-t-fuchsia-600'
        };
      default:
        return {
          icon: <Laptop className="w-4 h-4 text-sky-700 dark:text-sky-300" />,
          badgeClass: 'glass-sky font-bold',
          accentGradient: 'from-sky-500/20 to-transparent',
          topBorder: 'border-t-sky-600'
        };
    }
  };

  return (
    <section id="software-tools" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="glass-sky inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase mb-2 whitespace-nowrap">
            <Wrench className="w-3.5 h-3.5 text-sky-600 dark:text-sky-300 relative z-10" />
            <span className="relative z-10">Tech Stack &amp; Workflow</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-950">
            Software &amp; Tools
          </h2>
        </div>

        {/* 4 Software Category Groups */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {softwareCategories.map((group, idx) => {
            const config = getCategoryConfig(group.category);
            return (
              <div
                key={idx}
                id={`software-group-${idx}`}
                className={`shape-glow rounded-3xl p-6 sm:p-7 border border-slate-200/90 relative overflow-hidden flex flex-col justify-between transition-all duration-300 ${config.topBorder} border-t-4 bg-white shadow-sm hover:shadow-md`}
              >
                <div>
                  {/* Category Title & Badge */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="glass-shape p-2 rounded-xl">
                        <span className="relative z-10">{config.icon}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-950">
                        {group.category}
                      </h3>
                    </div>

                    <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${config.badgeClass}`}>
                      <span className="relative z-10">{group.tools.length} Tools</span>
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm mb-5 leading-relaxed text-slate-700 font-medium">
                    {group.description}
                  </p>

                  {/* Software Cards List */}
                  <div className="space-y-3 mb-4">
                    {group.tools.map((tool) => {
                      const cardContent = (
                        <>
                          {/* Logo + Software Name + Description */}
                          <div className="flex items-center gap-3.5 min-w-0">
                            <SoftwareLogo
                              type={tool.logoType}
                              size={44}
                              className="group-hover/tool:scale-110 transition-transform duration-300"
                            />

                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="text-sm sm:text-base font-black tracking-tight text-slate-950">
                                  {tool.name}
                                </h4>
                                {tool.level && (
                                  <span className="glass-shape text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                                    <span className="relative z-10">{tool.level}</span>
                                  </span>
                                )}
                              </div>
                              <p className="text-xs sm:text-sm mt-0.5 text-slate-700 font-semibold truncate max-w-sm sm:max-w-md">
                                {tool.description}
                              </p>
                            </div>
                          </div>

                          {/* Verified Check / External Link Badge */}
                          <div className="flex-shrink-0 flex items-center gap-2">
                            {tool.url && (
                              <ExternalLink className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 opacity-80 group-hover/tool:opacity-100 transition-opacity" />
                            )}
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 opacity-90 group-hover/tool:opacity-100 transition-opacity" />
                          </div>
                        </>
                      );

                      const cardClasses =
                        'p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 bg-slate-50/80 hover:bg-white hover:border-sky-400/80 transition-all duration-200 flex items-center justify-between gap-4 group/tool hover:scale-[1.01] hover:shadow-sm';

                      return tool.url ? (
                        <a
                          key={tool.id}
                          id={`tool-${tool.id}`}
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Open ${tool.name}`}
                          className={cardClasses}
                        >
                          {cardContent}
                        </a>
                      ) : (
                        <div key={tool.id} id={`tool-${tool.id}`} className={cardClasses}>
                          {cardContent}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Footer Micro-note */}
                <div className="pt-3 border-t border-slate-200 text-xs flex items-center justify-between gap-2 text-slate-700 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                    <span>Hands-on professional proficiency</span>
                  </span>
                  <span className="font-extrabold text-sky-700 uppercase tracking-wider text-[11px]">
                    Verified Stack
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
