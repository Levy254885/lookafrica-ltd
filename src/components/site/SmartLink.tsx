import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Internal paths use the router; external URLs, mailto: and tel: use a plain anchor. */
export function SmartLink({
  to,
  className,
  children,
  ...rest
}: {
  to: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  if (/^(https?:|mailto:|tel:)/i.test(to)) {
    const external = /^https?:/i.test(to);
    return (
      <a href={to} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to as never} className={className} {...rest}>
      {children}
    </Link>
  );
}
