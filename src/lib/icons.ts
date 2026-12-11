import {
  AppWindow,
  Briefcase,
  Code,
  Compass,
  FileSpreadsheet,
  FlaskConical,
  FlaskRound,
  GraduationCap,
  Lightbulb,
  Network,
  Pickaxe,
  Presentation,
  Printer,
  Rocket,
  School,
  Scissors,
  StickyNote,
  Zap,
  type LucideIcon,
} from 'lucide-react'

// 새 아이콘이 필요하면 여기에 import 후 등록 → programs.json 의 "icon" 값으로 사용
const ICONS: Record<string, LucideIcon> = {
  Briefcase,
  Code,
  Compass,
  FileSpreadsheet,
  FlaskConical,
  FlaskRound,
  GraduationCap,
  Lightbulb,
  Network,
  Pickaxe,
  Presentation,
  Printer,
  Rocket,
  School,
  Scissors,
  StickyNote,
  Zap,
}

export const getIcon = (name: string): LucideIcon => ICONS[name] ?? AppWindow
