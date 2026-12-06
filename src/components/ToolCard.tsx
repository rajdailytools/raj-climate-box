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
      className="group flex flex-col justify-between p-5 rounded-xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] hover:border-[#087F8C] dark:hover:border-[#65C7A5] transition-all duration-150 focus-visible:outline-2"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] text-[#087F8C] dark:text-[#65C7A5] group-hover:bg-[#087F8C] group-hover:text-white dark:group-hover:bg-[#12A6A6] dark:group-hover:text-[#091D27] transition-colors">
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </div>
          <ArrowUpRight
            className="w-4 h-4 text-[#71838A] dark:text-[#7E9BA5] group-hover:text-[#087F8C] dark:group-hover:text-[#65C7A5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
            aria-hidden="true"
          />
        </div>

        <p className="text-xs font-medium text-[#556B73] dark:text-[#8DA9B3] mb-1.5">
          {tool.categoryLabel}
        </p>

        <h3 className="text-base font-semibold text-[#172C35] dark:text-[#EAF5F6] group-hover:text-[#087F8C] dark:group-hover:text-[#65C7A5] transition-colors mb-2">
          {tool.name}
        </h3>

        <p className="text-sm leading-relaxed text-[#556B73] dark:text-[#9BB5BF]">
          {tool.summary}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#EDF5F5] dark:border-[#183847] flex items-center justify-between text-xs text-[#556B73] dark:text-[#8DA9B3]">
        <span>{tool.dataNature}</span>
        <span className="font-semibold text-[#087F8C] dark:text-[#65C7A5]">Open Tool</span>
      </div>
    </Link>
  );
}
