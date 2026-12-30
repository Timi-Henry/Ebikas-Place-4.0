"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { defaultCatalogTaxonomy } from "@/lib/product-taxonomy";
import { departmentGroups, storefrontLinks } from "@/lib/department-menu";
import type { CatalogTaxonomy } from "@/lib/types";
import "./department-menu.css";

function useDepartments() {
  const [catalog, setCatalog] = useState(defaultCatalogTaxonomy);
  const requested = useRef(false);
  function load() {
    if (requested.current) return;
    requested.current = true;
    fetch("/api/catalog-taxonomy")
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (data?.taxonomy?.families && data.taxonomy.productTypes && data.taxonomy.departments) setCatalog(data.taxonomy);
        else requested.current = false;
      })
      .catch(() => { requested.current = false; });
  }
  return { catalog, load };
}

function Groups({ catalog, section }: { catalog: CatalogTaxonomy; section: string }) {
  return <>
    {departmentGroups(catalog, section).map(group => (
      <div key={group.id}>
        <Link className="ep-group-title" href={group.href}>{group.label}</Link>
        {group.links.map(link => <Link key={link.href} href={link.href} prefetch={false}>{link.label}</Link>)}
      </div>
    ))}
    <div>
      <Link className="ep-group-title" href="/shop">All departments</Link>
      {catalog.departments.map(item => <Link href={"/shop?department=" + encodeURIComponent(item.id)} key={item.id}>{item.label}</Link>)}
    </div>
  </>;
}

export function MobileDepartments({ dismiss }: { dismiss: () => void }) {
  const { catalog, load } = useDepartments();
  return <div className="ep-mobile-sections" onClick={event => {
    if ((event.target as Element).closest("a")) dismiss();
  }}>
    {storefrontLinks.map(link => <details key={link.value} name="mobile-departments">
      <summary onClick={load}>{link.label}<ChevronDown size={16} /></summary>
      <Link href={link.href}>Shop all {link.label}</Link>
      <Groups catalog={catalog} section={link.value} />
    </details>)}
  </div>;
}

export function DepartmentMenu() {
  const { catalog, load } = useDepartments();
  const [active, setActive] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const delay = useRef<number | undefined>(undefined);
  function change(value: string, ms = 0) {
    window.clearTimeout(delay.current);
    if (value) load();
    if (ms) delay.current = window.setTimeout(() => setActive(value), ms);
    else setActive(value);
  }
  function dismiss() {
    root.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
    change("");
  }

  useEffect(() => {
    function outside(event: Event) {
      if (!(event.target instanceof Node) || !root.current?.contains(event.target)) {
        window.clearTimeout(delay.current);
        setActive("");
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      window.clearTimeout(delay.current);
      const button = root.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]');
      if (root.current?.contains(document.activeElement)) button?.focus();
      setActive("");
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", outside);
    return () => {
      window.clearTimeout(delay.current);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", outside);
    };
  }, []);

  return <div className="ep-department-menu" ref={root}
    onPointerLeave={event => { if (event.pointerType === "mouse") change("", 200); }}
    onPointerEnter={() => window.clearTimeout(delay.current)}>
    {storefrontLinks.map(link => {
      const open = active === link.value;
      const id = "flyout-" + link.value;
      return <div key={id} className="ep-department">
        <button type="button" aria-expanded={open} aria-controls={open ? id : undefined}
          onPointerEnter={event => { if (event.pointerType === "mouse") change(link.value, 100); }}
          onFocus={() => { if (!open) change(""); }}
          onKeyDown={event => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              change(link.value);
              requestAnimationFrame(() => document.getElementById(id)?.querySelector("a")?.focus());
            }
          }}
          onClick={() => change(open ? "" : link.value)}>{link.label}</button>
        {open && <div id={id} className="ep-flyout" onPointerEnter={() => window.clearTimeout(delay.current)}
          onClick={event => { if ((event.target as Element).closest("a")) change(""); }}>
          <div className="ep-flyout-top">
            <Link href={link.href}>Shop all {link.label} ↗</Link>
            <button type="button" aria-label="Close departments" onClick={dismiss}><X size={20} /></button>
          </div>
          <div className="ep-groups"><Groups catalog={catalog} section={link.value} /></div>
        </div>}
      </div>;
    })}
  </div>;
}
