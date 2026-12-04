import type { ReactNode } from "react";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "./table";
/** A small immutable revision history; owners supply scoped entries and guarded links. */
export function RecordVersionList({
  entries,
  showReason = true,
}: {
  showReason?: boolean;
  entries: readonly {
    key: string;
    link: ReactNode;
    description: ReactNode;
    recorded: ReactNode;
    reason: ReactNode;
  }[];
}) {
  return (
    <div className="overflow-x-auto">
      <Table className="[&_td]:whitespace-normal [&_td]:align-top">
        <TableHeader>
          <TableRow>
            <TableHead>Version</TableHead>
            <TableHead>Details</TableHead>
            <TableHead>Recorded</TableHead>
            {showReason && <TableHead>Reason</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map((entry) => (
            <TableRow key={entry.key}>
              <TableCell className="[&_a]:inline-flex [&_a]:min-h-8 [&_a]:items-center [&_a]:whitespace-nowrap">
                {entry.link}
              </TableCell>
              <TableCell>{entry.description}</TableCell>
              <TableCell>{entry.recorded}</TableCell>
              {showReason && (
                <TableCell className="break-words">{entry.reason}</TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
