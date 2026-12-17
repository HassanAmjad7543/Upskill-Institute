import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { as?: ElementType; className?: string; children: ReactNode; id?: string };

/** Page-width wrapper with the site gutter. */
export function Container({ as: Tag = "div", className, children, id }: Props) {
  return (
    <Tag id={id} className={cn("mx-auto w-full max-w-(--container-max) px-(--gutter)", className)}>
      {children}
    </Tag>
  );
}
