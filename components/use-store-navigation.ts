"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";

export function useStoreNavigation() {
  const [verifiedAdminUserId, setVerifiedAdminUserId] = useState<string | null>(null);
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

  function submitSearch(searchQuery: string) {
    const query = searchQuery.trim();
    if (isAdmin && /^[a-f\d]{24}$/i.test(query)) {
      window.location.href = "/products/" + query;
      return;
    }
    window.location.href = query ? "/shop?search=" + encodeURIComponent(query) : "/shop";
  }

  return { isSignedIn, isLoaded, user, isAdmin, submitSearch };
}
