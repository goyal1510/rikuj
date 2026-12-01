"use client";
import * as React from "react";
import { X } from "lucide-react";
import { Button } from "./button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";
import { useIsMobile } from "../hooks/use-mobile";
type Tool = {
  key: string;
  label: string;
  icon: React.ReactNode;
  content: React.ReactNode;
};
/** The open tool and its controls occupy ONE column; narrow screens use the shared Sheet. */
export function UtilityPanel({
  tools,
  defaultDesktopTool,
}: {
  tools: readonly Tool[];
  defaultDesktopTool?: string;
}) {
  const [active, setActive] = React.useState<string | null>(null);
  const [touched, setTouched] = React.useState(false);
  const mobile = useIsMobile();
  const refs = React.useRef(new Map<string, HTMLButtonElement>());
  const lastTrigger = React.useRef<string | null>(null);
  const selected = active ?? (!mobile && !touched ? defaultDesktopTool : null);
  const tool = tools.find((item) => item.key === selected);
  const close = React.useCallback(() => {
    setTouched(true);
    setActive(null);
    if (selected && !mobile) refs.current.get(selected)?.focus();
  }, [selected, mobile]);
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" &&
        !event.defaultPrevented &&
        selected &&
        !mobile
      ) {
        event.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, mobile, close]);
  return (
    <>
      <aside
        className={
          "utility-column order-last shrink-0 border-l bg-card " +
          (tool && !mobile ? "utility-column-open" : "utility-column-closed")
        }
        aria-label="Page utilities"
      >
        <nav
          aria-label="Page utilities"
          className={
            "relative flex flex-col gap-1 p-2 " +
            (tool && !mobile ? "border-b pb-3 pr-8" : "items-center pt-4")
          }
        >
          {tools.map((item) => (
            <Tooltip key={item.key}>
              <TooltipTrigger asChild>
                <Button
                  ref={(node) => {
                    if (node) refs.current.set(item.key, node);
                    else refs.current.delete(item.key);
                  }}
                  variant={selected === item.key ? "secondary" : "ghost"}
                  size={tool && !mobile ? "sm" : "icon"}
                  className={tool && !mobile ? "h-10 w-full justify-start" : ""}
                  aria-label={item.label}
                  aria-expanded={selected === item.key}
                  aria-controls={
                    selected === item.key ? "page-utility-panel" : undefined
                  }
                  onClick={() => {
                    lastTrigger.current = item.key;
                    setTouched(true);
                    if (selected === item.key) close();
                    else setActive(item.key);
                  }}
                >
                  {item.icon}
                  {tool && !mobile && <span>{item.label}</span>}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">{item.label}</TooltipContent>
            </Tooltip>
          ))}
          {tool && !mobile && (
            <Button
              className="absolute right-0.5 top-2 size-6"
              size="icon"
              variant="ghost"
              aria-label="Close utility panel"
              onClick={close}
            >
              <X className="size-3.5" />
            </Button>
          )}
        </nav>
        {tool && !mobile && (
          <div id="page-utility-panel" aria-label={tool.label} className="p-4">
            {tool.content}
          </div>
        )}
      </aside>
      <Sheet
        open={!!tool && mobile}
        onOpenChange={(open) => {
          if (!open) close();
        }}
      >
        <SheetContent
          id="page-utility-panel"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (lastTrigger.current)
              refs.current.get(lastTrigger.current)?.focus();
          }}
        >
          <SheetHeader>
            <SheetTitle>{tool?.label}</SheetTitle>
            <SheetDescription>Page utility</SheetDescription>
          </SheetHeader>
          <div className="px-4">{tool?.content}</div>
        </SheetContent>
      </Sheet>
    </>
  );
}
