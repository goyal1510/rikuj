import {
  Plus,
  PencilLine,
  FilePenLine,
  History,
  ArrowUpRight,
  ArrowLeft,
  FileText,
  Download,
  Copy,
  ClipboardCheck,
  NotebookPen,
  MessageSquarePlus,
  MessagesSquare,
  UserRoundPlus,
  CalendarDays,
  CalendarX2,
  LockKeyhole,
  Archive,
  ArchiveRestore,
  RefreshCw,
  Check,
  CheckCheck,
  Power,
  BookmarkPlus,
  Bell,
  ClipboardList,
  ArrowUp,
  ArrowDown,
  X,
  Play,
} from "lucide-react";
import { UiIcon } from "./icon";

/** Explicit action meaning, independent of labels, routes and permissions. */
const actionIcons = {
  create: Plus,
  edit: PencilLine,
  correction: FilePenLine,
  history: History,
  open: ArrowUpRight,
  back: ArrowLeft,
  document: FileText,
  download: Download,
  copy: Copy,
  review: ClipboardCheck,
  record: NotebookPen,
  request: MessageSquarePlus,
  reply: MessagesSquare,
  assign: UserRoundPlus,
  schedule: CalendarDays,
  cancel: CalendarX2,
  freeze: LockKeyhole,
  archive: Archive,
  restore: ArchiveRestore,
  refresh: RefreshCw,
  confirm: Check,
  markRead: CheckCheck,
  toggle: Power,
  save: BookmarkPlus,
  notifications: Bell,
  prepare: ClipboardList,
  ascending: ArrowUp,
  descending: ArrowDown,
  clear: X,
  run: Play,
} as const;
export type ActionIntent = keyof typeof actionIcons;
export function ActionIcon({
  intent,
  className,
}: {
  intent: ActionIntent;
  className?: string;
}) {
  return <UiIcon icon={actionIcons[intent]} className={className} />;
}
