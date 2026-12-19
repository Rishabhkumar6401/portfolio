import {
  Binary,
  Braces,
  CalendarClock,
  Clock3,
  Gauge,
  KeyRound,
  Webhook,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "webhook-tester": Webhook,
  "cache-test": Gauge,
  "json-formatter": Braces,
  "jwt-decoder": KeyRound,
  base64: Binary,
  "unix-timestamp": Clock3,
  "cron-expression": CalendarClock,
};
export default function ToolIcon({ slug }: { slug: string }) {
  const Icon = icons[slug] ?? Wrench;
  return (
    <span className={"tool-icon icon-" + slug} aria-hidden="true">
      <Icon strokeWidth={1.8} />
    </span>
  );
}
