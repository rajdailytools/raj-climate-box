import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Clock,
  CloudDrizzle,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  Flame,
  Gauge,
  GlassWater,
  Globe2,
  History,
  Leaf,
  SlidersHorizontal,
  Sun,
  SunMedium,
  Sunrise,
  Thermometer,
  TreePine,
  TrendingUp,
  Waves,
  Wind,
  Zap,
} from 'lucide-react';
import { ToolDefinition } from '../tools/toolsCatalog';

export const TOOL_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  CloudSun,
  CalendarDays,
  Thermometer,
  Droplets,
  Flame,
  Wind,
  CloudDrizzle,
  Sun,
  CloudRain,
  History,
  ArrowLeftRight,
  TrendingUp,
  Globe2,
  Waves,
  BarChart3,
  Leaf,
  GlassWater,
  Zap,
  SunMedium,
  TreePine,
  Gauge,
  Compass,
  Sunrise,
  Clock,
  SlidersHorizontal,
};

export function ToolIcon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  const Icon = TOOL_ICON_MAP[name] ?? Globe2;
  return <Icon className={className} aria-hidden="true" />;
}

interface ToolCardProps {
  tool: ToolDefinition;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      to={tool.path}
      className="group flex flex-col justify-between p-5 rounded-xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-all duration-150 focus-visible:outline-2"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-[#15803D] dark:text-[#84CC16] group-hover:bg-[#15803D] group-hover:text-white dark:group-hover:bg-[#0284C7] dark:group-hover:text-[#0B1712] transition-colors">
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </div>
          <ArrowUpRight
            className="w-4 h-4 text-[#6B8778] dark:text-[#7E9BA5] group-hover:text-[#15803D] dark:group-hover:text-[#84CC16] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
            aria-hidden="true"
          />
        </div>

        <p className="text-xs font-medium text-[#4F6B5D] dark:text-[#8AA697] mb-1.5">
          {tool.categoryLabel}
        </p>

        <h3 className="text-base font-semibold text-[#163326] dark:text-[#E8F4ED] group-hover:text-[#15803D] dark:group-hover:text-[#84CC16] transition-colors mb-2">
          {tool.name}
        </h3>

        <p className="text-sm leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9]">
          {tool.summary}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#E3F0E8] dark:border-[#1B352A] flex items-center justify-between text-xs text-[#4F6B5D] dark:text-[#8AA697]">
        <span>{tool.dataNature}</span>
        <span className="font-semibold text-[#15803D] dark:text-[#84CC16]">Open Tool</span>
      </div>
    </Link>
  );
}
