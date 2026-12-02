import type { ReactNode } from "react";

export function SlideCanvas({
  active,
  className,
  children,
}: {
  active: boolean;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={`slide ${className}`} data-active={active} inert={!active}>
      {children}
    </div>
  );
}
