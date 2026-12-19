import ToolWindow from "@/components/ToolWindow";
import "./tools.css";

export default function ToolsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <ToolWindow>{children}</ToolWindow>;
}
