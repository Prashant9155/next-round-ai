import {
  Brain,
  Code2,
  LayoutDashboard,
  FileText,
  Settings,
  MessageSquare,
} from "lucide-react";

export const DASHBOARD_NAVIGATION = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Mock Interviews",
    href: "/dashboard/interviews",
    icon: Brain,
  },
  {
    label: "Coding Practice",
    href: "/dashboard/coding",
    icon: Code2,
  },
  {
    label: "AI Feedback",
    href: "/dashboard/feedback",
    icon: MessageSquare,
  },
  {
    label: "Resume Analysis",
    href: "/dashboard/resume",
    icon: FileText,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];