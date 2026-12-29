"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useIsCurrent, type NavItem } from "./nav-links";

interface MobileMenuProps {
  items: NavItem[];
  cta: NavItem;
  text: { title: string; open: string; close: string; nav: string };
}

export function MobileMenu({ items, cta, text }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const isCurrent = useIsCurrent();
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="-mr-2.5 lg:hidden" aria-label={text.open} />}
      >
        <Menu className="size-6" />
      </SheetTrigger>
      <SheetContent
        showCloseButton={false}
        className="on-navy gap-0 bg-navy text-white data-[side=right]:w-full data-[side=right]:border-0 data-[side=right]:sm:max-w-md"
      >
        <div className="flex h-(--header) shrink-0 items-center justify-between border-b border-navy-line px-(--gutter)">
          <SheetTitle className="text-lg font-semibold text-white">{text.title}</SheetTitle>
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon"
                className="-mr-2.5 text-white hover:bg-navy-raised hover:text-white"
                aria-label={text.close}
              />
            }
          >
            <X className="size-6" />
          </SheetClose>
        </div>
        <nav aria-label={text.nav} className="flex-1 overflow-y-auto px-(--gutter) py-4">
          <ul>
            {items.map((item) => {
              const current = isCurrent(item.href);
              return (
                <li key={item.href} className="border-b border-navy-line">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "block py-4 text-2xl font-semibold tracking-[-0.02em]",
                      current && "underline decoration-signal-light decoration-[3px] underline-offset-8",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="shrink-0 p-(--gutter)">
          <Link
            href={cta.href}
            onClick={close}
            className={cn(buttonVariants({ variant: "inverse", size: "lg" }), "w-full")}
          >
            {cta.label}
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
