"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { Crest } from "./icons";

export function ThresholdLink({
  href,
  children,
  className,
  label,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <>
      <Link
        href={href}
        className={className}
        aria-label={label}
        onNavigate={(event) => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
          event.preventDefault();
          if (leaving) return;
          setLeaving(true);
          timer.current = setTimeout(() => router.push(href), 480);
        }}
      >
        {children}
      </Link>
      {leaving &&
        createPortal(
          <div
            className="threshold-veil"
            role="status"
            aria-label="Открываем диалог"
          >
            <Crest size={56} />
          </div>,
          document.body,
        )}
    </>
  );
}
