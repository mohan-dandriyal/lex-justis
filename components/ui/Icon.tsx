import {
  ArrowUpRight, Award, Baby, BookOpen, Briefcase, Building, Building2, CalendarCheck, CircleHelp, ClipboardList, Clock, Compass,
  Eye, FileCheck, FilePen, FileText, FolderOpen, Gavel, GraduationCap, Handshake, HandHeart, Heart, House, Info, Landmark, Laptop, Layers,
  Library, Lightbulb, ListChecks, Lock, Mail, MapPin, Megaphone, MessageCircle, MessageSquare, Network, Newspaper, PenLine,
  Phone, Plane, Quote, Scale, Search, Shield, ShieldCheck, ShoppingBag, Siren, Sparkles, Stamp, Target, Timer, Trophy, UserCheck, UserRound,
  Users, Video, Wallet, Workflow, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  ArrowUpRight, Award, Baby, BookOpen, Briefcase, Building, Building2, CalendarCheck, CircleHelp, ClipboardList, Clock, Compass,
  Eye, FileCheck, FilePen, FileText, FolderOpen, Gavel, GraduationCap, Handshake, HandHeart, Heart, House, Info, Landmark, Laptop, Layers,
  Library, Lightbulb, ListChecks, Lock, Mail, MapPin, Megaphone, MessageCircle, MessageSquare, Network, Newspaper, PenLine,
  Phone, Plane, Quote, Scale, Search, Shield, ShieldCheck, ShoppingBag, Siren, Sparkles, Stamp, Target, Timer, Trophy, UserCheck, UserRound,
  Users, Video, Wallet, Workflow,
};

interface IconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

/** Renders a Lucide icon from the string name stored in template.json. */
export default function Icon({ name, className = "h-5 w-5", strokeWidth = 1.5 }: IconProps) {
  const Component = icons[name] ?? Scale;
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
