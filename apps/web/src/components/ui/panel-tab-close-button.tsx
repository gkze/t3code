import { X } from "lucide-react";
import type { ReactNode } from "react";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";

interface PanelTabCloseButtonProps {
  children: ReactNode;
  label: string;
  onClick: () => void;
  size?: "xs" | "sm";
  tooltip?: string;
}

export function PanelTabCloseButton({
  children,
  label,
  onClick,
  size = "xs",
  tooltip,
}: PanelTabCloseButtonProps) {
  const iconSize = size === "sm" ? "size-3.5" : "size-3";
  const button = (
    <button
      type="button"
      className={`cursor-pointer group/close relative flex shrink-0 items-center justify-center rounded-sm hover:bg-muted ${size === "sm" ? "size-5" : "size-4"}`}
      aria-label={label}
      onPointerDown={(event) => event.stopPropagation()}
      onClick={onClick}
    >
      <span
        className={`relative flex ${iconSize} items-center justify-center group-hover/tab:hidden group-focus-visible/close:hidden`}
      >
        {children}
      </span>
      <X className={`hidden ${iconSize} group-hover/tab:block group-focus-visible/close:block`} />
    </button>
  );

  if (!tooltip) return button;

  return <SharedTooltipTrigger render={button} label={tooltip} />;
}
