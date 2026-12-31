"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Heart, Menu, Search, X } from "lucide-react";
import { SignInButton, useClerk } from "@clerk/nextjs";
import { useCart } from "./cart-provider";
import { DepartmentMenu, MobileDepartments } from "./department-menu";
import { useOverlayDialog } from "./use-overlay-dialog";
import { useStoreNavigation } from "./use-store-navigation";
import { ThemeToggle } from "./theme-toggle";
import { businessInfo } from "@/lib/business-info";

const Cart = dynamic(() => import("./cart-drawer").then(m => m.CartDrawer), { ssr: false });
const Orders = dynamic(() => import("./orders-drawer").then(m => m.OrdersDrawer), { ssr: false });
const Wishlist = dynamic(() => import("./wishlist-drawer").then(m => m.WishlistDrawer), { ssr: false });

export function HomeHeader() {
  const [panel, show] = useState<"menu" | "search" | "cart" | "orders" | "wishlist" | null>(null);
  const close = () => show(null);
  const dialog = useOverlayDialog<HTMLDivElement>(panel === "menu", close);
  const trigger = useRef<HTMLButtonElement>(null);
  const { isAdmin, isLoaded, isSignedIn, submitSearch } = useStoreNavigation();
  const { openUserProfile, signOut } = useClerk();
  const { count, wishlistCount } = useCart();

  function closeSearch() {
    close();
    requestAnimationFrame(() => trigger.current?.focus());
  }

  return <>
    <header className="ep-mast">
      <div className="ep-note">Delivery within Lagos　 · 　Pickup in Akowonjo</div>
      <nav className="ep-bar" aria-label="Main navigation">
        {panel === "search" ? (
          <form role="search" className="ep-search" onKeyDown={e => {
            if (e.key === "Escape") closeSearch();
          }} onSubmit={e => {
            e.preventDefault();
            submitSearch(String(new FormData(e.currentTarget).get("q") || ""));
          }}>
            <input name="q" type="search" autoFocus aria-label="Search products"
              placeholder={isAdmin ? "Search products or paste a product ID" : "Search clothes, shoes, bags and more"} />
            <button aria-label="Search"><Search /></button>
            <button type="button" aria-label="Close search" onClick={closeSearch}><X /></button>
          </form>
        ) : <>
          <button className="ep-hamburger" aria-label="Open menu" onClick={() => show("menu")}><Menu /></button>
          <Link href="/" className="ep-logo" aria-label="Ebika's Place home">
            <span aria-hidden="true">E<i>P</i></span>Ebika’s Place
          </Link>
          <DepartmentMenu />
          <div className="ep-tools">
            <button ref={trigger} aria-label="Open search" onClick={() => show("search")}><Search /></button>
            <button className="ep-wide" aria-label="Open wishlist" onClick={() => show("wishlist")}>
              <Heart />{wishlistCount > 0 && <b>{wishlistCount}</b>}
            </button>
            <button className="ep-wide" aria-label="Open account menu" onClick={() => show("menu")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <circle cx="12" cy="7" r="4.5" /><path d="M3 21a9 8 0 0 1 18 0Z" />
              </svg>
            </button>
            <button aria-label="Open cart" onClick={() => show("cart")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M5 7h14l2 13q0 2-2 2H5q-2 0-2-2L5 7Z M8 7V6a4 4 0 0 1 8 0v1" />
              </svg>
              {count > 0 && <b>{count}</b>}
            </button>
          </div>
        </>}
      </nav>
    </header>
    {panel === "menu" && <div className="ep-shade" onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="ep-drawer" ref={dialog} role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1}>
        <div className="ep-drawer-top">Ebika’s Place<button data-dialog-close aria-label="Close menu" onClick={close}><X /></button></div>
        {isSignedIn ? <button onClick={() => { close(); openUserProfile(); }}>Manage account</button>
          : isLoaded && <SignInButton mode="modal"><button onClick={close}>Sign in</button></SignInButton>}
        <button onClick={() => show("orders")}>Orders</button>
        <button onClick={() => show("wishlist")}>Wishlist ({wishlistCount})</button>
        <button onClick={() => show("cart")}>Cart ({count})</button>
        {isSignedIn && <Link href="/addresses" onClick={close}>Saved addresses</Link>}
        <ThemeToggle className="ep-theme">Appearance</ThemeToggle>
        <h2>Shop the collection</h2>
        <Link href="/shop" onClick={close}>All products</Link>
        <MobileDepartments dismiss={close} />
        <h2>Discover</h2>
        <Link href="/shop?filter=new">New arrivals</Link>
        <Link href="/shop?filter=best-seller">Popular</Link>
        <Link href="/shop?price=under-20000">Under ₦20k</Link>
        <a href="#about" onClick={close}>Delivery &amp; pickup</a>
        <a href={businessInfo.whatsappHref}>WhatsApp support</a>
        {isAdmin && <Link href="/admin">Admin dashboard</Link>}
        {isSignedIn && <button onClick={() => { close(); void signOut(); }}>Sign out</button>}
      </div>
    </div>}
    {panel === "cart" && <Cart open onClose={close} />}
    {panel === "orders" && <Orders open onClose={close} />}
    {panel === "wishlist" && <Wishlist open onClose={close} />}
  </>;
}
