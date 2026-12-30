"use client";

import {
  Grid2X2,
  Heart,
  MapPin,
  Menu,
  PackageCheck,
  Phone,
  Search,
  ShoppingBag,
  Truck,
  UserRound,
  X
} from "lucide-react";
import { SignInButton, UserButton, useClerk, useUser } from "@clerk/nextjs";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { BrandMark } from "@/components/brand-mark";
import { useOverlayDialog } from "@/components/use-overlay-dialog";
import { useCart } from "@/components/cart-provider";
import { DepartmentMenu, MobileDepartments } from "@/components/department-menu";
import { businessInfo } from "@/lib/business-info";

const CartDrawer = dynamic(() => import("@/components/cart-drawer").then((module) => module.CartDrawer), { ssr: false });
const OrdersDrawer = dynamic(() => import("@/components/orders-drawer").then((module) => module.OrdersDrawer), { ssr: false });
const WishlistDrawer = dynamic(() => import("@/components/wishlist-drawer").then((module) => module.WishlistDrawer), { ssr: false });

const utilityLinks = [
  { label: "Home", href: "/" },
  { label: "New arrivals", href: "/shop?filter=new" },
  { label: "Popular", href: "/shop?filter=best-seller" },
  { label: "Under NGN 20k", href: "/shop?price=under-20000" },
  { label: "About", href: "/#about" }
];

function AccountUserButton() {
  return <UserButton />;
}

export function Nav({ homepage = false }: { homepage?: boolean }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [verifiedAdminUserId, setVerifiedAdminUserId] = useState<string | null>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileDialogRef = useOverlayDialog<HTMLDivElement>(mobileOpen, () => setMobileOpen(false));
  const { count, wishlistCount } = useCart();
  const { openUserProfile, signOut } = useClerk();
  const { isSignedIn, isLoaded, user } = useUser();
  const publicMetadata = user?.publicMetadata as { role?: string; admin?: boolean } | undefined;
  const metadataAdmin = publicMetadata?.role === "admin" || publicMetadata?.admin === true;
  const isAdmin = metadataAdmin || Boolean(user?.id && verifiedAdminUserId === user.id);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user?.id || metadataAdmin) return;
    const controller = new AbortController();
    fetch("/api/admin/access", { cache: "no-store", signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (data?.isAdmin) setVerifiedAdminUserId(user.id);
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [isLoaded, isSignedIn, metadataAdmin, user?.id]);

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 24);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  function submitSearch() {
    const query = searchQuery.trim();
    setMobileSearchOpen(false);
    if (isAdmin && /^[a-f\d]{24}$/i.test(query)) {
      window.location.href = "/products/" + query;
      return;
    }
    window.location.href = query ? "/shop?search=" + encodeURIComponent(query) : "/shop";
  }

  function openMobileSearch() {
    setMobileOpen(false);
    setMobileSearchOpen(true);
    window.requestAnimationFrame(() => mobileSearchInputRef.current?.focus());
  }

  function closeMobileSearch() {
    setMobileSearchOpen(false);
    window.requestAnimationFrame(() => mobileSearchTriggerRef.current?.focus());
  }

  return (
    <>
      <header className={"site-header " + (scrolled ? "site-header-scrolled" : "")}>
        <div className="commerce-top-strip">
          <div className="top-strip-inner">
            <span className="top-strip-promise"><Truck size={14} /> {homepage ? "Delivery within Lagos　 · 　Pickup in Akowonjo" : "Delivery within Lagos State"}</span>
            <div className="top-strip-links">
              <a href={businessInfo.phoneHref}><Phone size={14} /> {businessInfo.phone}</a>
              <button type="button" onClick={() => setOrdersOpen(true)}><PackageCheck size={14} /> Track an order</button>
              <a href="/addresses"><MapPin size={14} /> Saved addresses</a>
            </div>
          </div>
        </div>

        <nav className={`nav${mobileSearchOpen ? " nav-search-active" : ""}`} aria-label="Main navigation">
          <div className="nav-inner">
            <Link className="brand" href="/" aria-label="Ebika's Place home">
              {homepage ? <span className="ep-mark" aria-hidden="true">E<i>P</i></span> : <BrandMark priority />}
              <span className="brand-copy">
                <strong>Ebika’s <b>Place</b></strong>
                <small>{businessInfo.tagline}</small>
              </span>
            </Link>

            {homepage && !mobileSearchOpen && (
              <div className="ep-departments">
                <DepartmentMenu />
              </div>
            )}
            <form
              className={"market-search " + (mobileSearchOpen ? "market-search-mobile-open" : "")}
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                submitSearch();
              }}
            >
              <label className="sr-only" htmlFor="site-search">Search Ebika’s Place</label>
              <span className="search-department">All products</span>
              <input
                id="site-search"
                ref={mobileSearchInputRef}
                type="search"
                placeholder={isAdmin ? "Search products or paste a product ID" : "Search clothes, shoes, bags and more"}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") closeMobileSearch();
                }}
              />
              <button type="submit" aria-label="Search">
                <Search size={20} />
              </button>
              <button className="mobile-search-close" type="button" onClick={closeMobileSearch} aria-label="Close search">
                <X size={19} />
              </button>
            </form>

            <div className="nav-actions">
              <button
                className="nav-action nav-mobile-search-trigger"
                ref={mobileSearchTriggerRef}
                type="button"
                onClick={openMobileSearch}
                aria-label="Open search"
                aria-expanded={mobileSearchOpen}
              >
                <span className="nav-action-icon"><Search size={20} /></span>
                <small>Search</small>
              </button>
              {!homepage && <ThemeToggle className="nav-action nav-theme-action" />}
              <button className="nav-action wishlist-nav-action" type="button" onClick={() => setWishlistOpen(true)} aria-label="Open wishlist">
                <span className="nav-action-icon">
                  <Heart size={20} />
                  {wishlistCount > 0 ? <b>{wishlistCount}</b> : null}
                </span>
                <small>Wishlist</small>
              </button>
              <button className="nav-action orders-nav-action" type="button" onClick={() => setOrdersOpen(true)} aria-label="Open orders">
                <span className="nav-action-icon"><PackageCheck size={20} /></span>
                <small>Orders</small>
              </button>
              <button className="nav-action cart-nav-action" type="button" onClick={() => setCartOpen(true)} aria-label="Open cart">
                <span className="nav-action-icon">
                  {homepage ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path d="M5 7h14l2 13q0 2-2 2H5q-2 0-2-2L5 7Z M8 7V6a4 4 0 0 1 8 0v1" />
                    </svg>
                  ) : <ShoppingBag size={21} />}
                  {count > 0 ? <b>{count}</b> : null}
                </span>
                <small>Cart</small>
              </button>
              {homepage ? (
                <button className="nav-action ep-account" type="button" aria-label="Open account menu" onClick={() => setMobileOpen(true)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <circle cx="12" cy="7" r="4.5" />
                    <path d="M3 21a9 8 0 0 1 18 0Z" />
                  </svg>
                </button>
              ) : isLoaded && !isSignedIn ? (
                <SignInButton mode="modal">
                  <button className="nav-action account-nav-action" type="button" aria-label="Sign in">
                    <span className="nav-action-icon"><UserRound size={20} /></span>
                    <small>Sign in</small>
                  </button>
                </SignInButton>
              ) : null}
              {!homepage && isLoaded && isSignedIn ? (
                <div className="nav-user-wrap" aria-label="Account menu">
                  <AccountUserButton />
                  <small>Account</small>
                </div>
              ) : null}
              <button
                className="nav-action mobile-menu-trigger"
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((value) => !value)}
              >
                <span className="nav-action-icon">{mobileOpen ? <X size={22} /> : <Menu size={22} />}</span>
                <small>Menu</small>
              </button>
            </div>
          </div>

          <div className="department-nav">
            <div className="department-nav-inner">
              <Link className="department-nav-all" href="/shop">
                <Grid2X2 size={16} /> All products
              </Link>
              {!homepage && <DepartmentMenu />}
              <span className="department-nav-divider" />
              {utilityLinks.slice(1, 4).map((link) => (
                <Link className="department-nav-offer" href={link.href} key={link.href}>{link.label}</Link>
              ))}
              {isAdmin ? <Link className="department-nav-admin" href="/admin">Admin dashboard</Link> : null}
            </div>
          </div>

          {mobileOpen ? (
            <>
              <button className="mobile-nav-backdrop" type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />
              <div ref={mobileDialogRef} className="mobile-nav-panel" role="dialog" aria-modal="true" aria-label="Mobile navigation" tabIndex={-1}>
                <div className="mobile-nav-head">
                  <span className="mobile-nav-brand"><BrandMark /><strong>Menu</strong></span>
                  <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" data-dialog-close><X size={20} /></button>
                </div>
                <div className="mobile-nav-scroll">
                  <section className="mobile-nav-section mobile-nav-account-section" aria-labelledby="mobile-account-heading">
                    <div className="mobile-nav-section-heading">
                      <span>01</span>
                      <div>
                        <strong id="mobile-account-heading">Your account</strong>
                        <small>Orders, saved products and preferences</small>
                      </div>
                    </div>
                    <div className="mobile-nav-account-tools">
                      {isLoaded && !isSignedIn ? (
                        <SignInButton mode="modal">
                          <button className="mobile-nav-account-primary" type="button" onClick={() => setMobileOpen(false)}>
                            <UserRound size={19} />
                            <span><strong>Sign in</strong><small>Access orders and saved details</small></span>
                          </button>
                        </SignInButton>
                      ) : null}
                      {isLoaded && isSignedIn ? (
                        <button
                          className="mobile-nav-account-summary"
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            openUserProfile();
                          }}
                        >
                          <span
                            className="mobile-nav-account-avatar"
                            style={user?.imageUrl ? { backgroundImage: `url(${user.imageUrl})` } : undefined}
                            aria-hidden="true"
                          >
                            {!user?.imageUrl ? <UserRound size={18} /> : null}
                          </span>
                          <span><strong>Manage account</strong><small>Profile, password and security</small></span>
                        </button>
                      ) : null}
                      <div className="mobile-nav-account-shortcuts">
                        <button
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            setWishlistOpen(true);
                          }}
                        >
                          <Heart size={17} />
                          <span>Wishlist{wishlistCount > 0 ? ` (${wishlistCount})` : ""}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            setOrdersOpen(true);
                          }}
                        >
                          <PackageCheck size={17} />
                          <span>Orders</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            setCartOpen(true);
                          }}
                        >
                          <ShoppingBag size={17} />
                          <span>Cart{count > 0 ? ` (${count})` : ""}</span>
                        </button>
                      </div>
                      {isSignedIn ? (
                        <Link className="mobile-nav-address-link" href="/addresses" onClick={() => setMobileOpen(false)}>
                          <MapPin size={17} />
                          <span>Saved addresses</span>
                        </Link>
                      ) : null}
                      <ThemeToggle className="mobile-nav-theme-row">
                        <span><strong>Appearance</strong><small>Switch light or dark mode</small></span>
                      </ThemeToggle>
                      {isSignedIn && (
                        <button type="button" className="mobile-nav-theme-row" onClick={() => {
                          setMobileOpen(false);
                          void signOut();
                        }}>Sign out</button>
                      )}
                    </div>
                  </section>

                  <section className="mobile-nav-section mobile-nav-shop-section" aria-labelledby="mobile-shop-heading">
                    <div className="mobile-nav-section-heading">
                      <span>02</span>
                      <div>
                        <strong id="mobile-shop-heading">Shop departments</strong>
                        <small>Browse the collection by department</small>
                      </div>
                    </div>
                    <div className="mobile-nav-categories">
                      <Link className="mobile-nav-all-products" href="/shop" onClick={() => setMobileOpen(false)}>
                        <Grid2X2 size={17} />
                        <span>All products</span>
                      </Link>
                      <MobileDepartments dismiss={() => setMobileOpen(false)} />
                    </div>
                  </section>

                  <section className="mobile-nav-section mobile-nav-discover-section" aria-labelledby="mobile-discover-heading">
                    <div className="mobile-nav-section-heading">
                      <span>03</span>
                      <div>
                        <strong id="mobile-discover-heading">Discover</strong>
                        <small>Collections, offers and store information</small>
                      </div>
                    </div>
                    <nav className="mobile-nav-utilities" aria-label="Mobile shortcuts">
                      {utilityLinks.map((link) => (
                        <Link
                          href={link.href}
                          key={"mobile-" + link.href}
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.label}
                        </Link>
                      ))}
                      {isAdmin ? <Link href="/admin" onClick={() => setMobileOpen(false)}>Admin dashboard</Link> : null}
                    </nav>
                  </section>

                  <section className="mobile-nav-section mobile-nav-support-section" aria-labelledby="mobile-support-heading">
                    <div className="mobile-nav-section-heading">
                      <span>04</span>
                      <div>
                        <strong id="mobile-support-heading">Store support</strong>
                        <small>Get help before sending a rider</small>
                      </div>
                    </div>
                    <a className="mobile-help-card" href={businessInfo.whatsappHref}>
                      <Phone size={19} />
                      <span><strong>Need help ordering?</strong><small>Call or WhatsApp {businessInfo.phone}</small></span>
                    </a>
                  </section>
                </div>
              </div>
            </>
          ) : null}
        </nav>
      </header>

      {wishlistOpen ? <WishlistDrawer open onClose={() => setWishlistOpen(false)} /> : null}
      {ordersOpen ? <OrdersDrawer open onClose={() => setOrdersOpen(false)} /> : null}
      {cartOpen ? <CartDrawer open onClose={() => setCartOpen(false)} /> : null}
    </>
  );
}
