import React from "react";
import {
  TrendingUp,
  Search,
  MapPin,
  Sparkles,
  Share2,
  MousePointerClick,
  Layout,
  Globe,
  ShoppingBag,
  Palette,
  PenTool,
  Film,
  FileText,
  MessageSquare,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  Search,
  MapPin,
  Sparkles,
  Share2,
  MousePointerClick,
  Layout,
  Globe,
  ShoppingBag,
  Palette,
  PenTool,
  Film,
  FileText,
  MessageSquare,
};

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] || TrendingUp;
  return <Icon className={className} />;
}
