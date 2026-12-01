"use client";
import Link from "next/link";
import {
  CalendarDays,
  Clock3,
  ClipboardList,
  Plus,
  Circle,
  CircleDot,
  MoreHorizontal,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@rikuj/ui/button";
import { Badge } from "@rikuj/ui/badge";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@rikuj/ui/dropdown-menu";
import { pageByKey } from "../../config/navigation";
import { usePreviewContext } from "../shell/workspace-context";
const schedule = [
  {
    time: "10:15 AM",
    name: "Asha Sharma",
    reference: "RVP-PAT-00000041",
    state: "Waiting",
    tone: "waiting",
    current: true,
  },
  {
    time: "10:00 AM",
    name: "Kabir Singh",
    reference: "RVP-PAT-00000052",
    state: "With doctor",
    tone: "progress",
    current: false,
  },
  {
    time: "11:00 AM",
    name: "Rohan Mehta",
    reference: "RVP-PAT-00000073",
    state: "Booked",
    tone: "neutral",
    current: false,
  },
  {
    time: "11:30 AM",
    name: "Priya Nair",
    reference: "RVP-PAT-00000068",
    state: "Booked",
    tone: "neutral",
    current: false,
  },
];
export function MyDay() {
  const { facility, facilityId } = usePreviewContext();
  const clinic = facilityId !== "jaipur-hospital";
  const rows = schedule.map((row, index) =>
    facilityId === "sunrise-clinic"
      ? {
          ...row,
          name: ["Meera Jain", "Vikram Shah", "Diya Verma", "Aarav Shah"][
            index
          ]!,
          reference: "SUN-PAT-000000" + (61 + index),
        }
      : row,
  );
  const renderRow = (row: (typeof rows)[number]) => (
    <li
      className={"day-task " + (row.current ? "day-task-current" : "")}
      key={row.reference}
    >
      {row.current ? (
        <CircleDot className="timeline-dot text-primary" />
      ) : (
        <Circle className="timeline-dot text-muted-foreground" />
      )}
      <span className="task-time">{row.time}</span>
      <div className="task-person">
        <p>{row.name}</p>
        <span>
          {row.reference} · {row.state}
        </span>
      </div>
      <Badge variant="outline" className={"status-" + row.tone}>
        {row.state}
      </Badge>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="icon"
            variant="ghost"
            aria-label={"Actions for " + row.name}
          >
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Record workflow not connected</DropdownMenuLabel>
          <DropdownMenuItem asChild>
            <Link href={pageByKey("patient.list").path}>
              Patient directory
              <ArrowUpRight />
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </li>
  );
  return (
    <div className="my-day-reference">
      <div className="reference-page-heading">
        <div>
          <h1>{pageByKey("start.day").title}</h1>
          <p>
            Tue, 1 Dec 2026 <span aria-hidden="true">·</span> {facility}
          </p>
        </div>
        <div className="day-clock">
          <span>
            <CalendarDays />1 Dec 2026
          </span>
          <span>
            <Clock3 />
            10:30 AM IST
          </span>
        </div>
      </div>
      <section aria-label="Day summary" className="day-summary">
        <div className="day-summary-number">
          <span>Waiting</span>
          <strong>{clinic ? 3 : 8}</strong>
        </div>
        <div className="day-summary-number">
          <span>Pending reviews</span>
          <strong>{clinic ? 1 : 3}</strong>
        </div>
        <div className="day-summary-actions">
          <Button
            variant="outline"
            size="sm"
            disabled
            title="Schedule summaries are not connected yet"
          >
            <ClipboardList />
            Summarise schedule
          </Button>
          <Button size="sm" disabled title="Task creation is not connected yet">
            <Plus />
            Add task
          </Button>
        </div>
      </section>
      <section className="day-timeline" aria-labelledby="today-tasks">
        <h2 id="today-tasks">Today’s tasks</h2>
        <div className="timeline-group">
          <Badge variant="secondary">Now</Badge>
          <span>(1)</span>
        </div>
        <ol className="timeline-list">{rows.slice(0, 2).map(renderRow)}</ol>
        <div className="timeline-now">
          <span>10:30 AM (now)</span>
        </div>
        <div className="timeline-group">
          <Badge variant="secondary">Next</Badge>
          <span>(2)</span>
        </div>
        <ol className="timeline-list">{rows.slice(2).map(renderRow)}</ol>
      </section>
    </div>
  );
}
