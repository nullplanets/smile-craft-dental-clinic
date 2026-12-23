import {
  Activity,
  Anchor,
  Baby,
  CalendarCheck,
  ClipboardList,
  Gem,
  HeartHandshake,
  HeartPulse,
  Layers,
  Leaf,
  ScanLine,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Activity,
  Anchor,
  Baby,
  CalendarCheck,
  ClipboardList,
  Gem,
  HeartHandshake,
  HeartPulse,
  Layers,
  Leaf,
  ScanLine,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
};

export const AVAILABLE_ICONS = Object.keys(ICON_MAP);

export function DynamicIcon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name?: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = (name && ICON_MAP[name]) || Stethoscope;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
