"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Brand, NavbarVariant } from "@/lib/types";

interface NavigationState {
  activeBrand: Brand;
  navVariant: NavbarVariant;
  isBurgerOpen: boolean;
  openBurger: () => void;
  closeBurger: () => void;
  toggleBurger: () => void;
  setActiveBrand: (brand: Brand) => void;
}

const NavigationContext = createContext<NavigationState | null>(null);

interface NavigationProviderProps {
  children: ReactNode;
  initialBrand?: Brand;
  initialVariant?: NavbarVariant;
}

export function NavigationProvider({
  children,
  initialBrand = "af",
  initialVariant = "af-v0",
}: NavigationProviderProps) {
  const [activeBrand, setActiveBrand] = useState<Brand>(initialBrand);
  const [navVariant] = useState<NavbarVariant>(initialVariant);
  const [isBurgerOpen, setIsBurgerOpen] = useState(false);

  const openBurger = useCallback(() => {
    setIsBurgerOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeBurger = useCallback(() => {
    setIsBurgerOpen(false);
    document.body.style.overflow = "";
  }, []);

  const toggleBurger = useCallback(() => {
    setIsBurgerOpen((prev) => {
      const next = !prev;
      document.body.style.overflow = next ? "hidden" : "";
      return next;
    });
  }, []);

  return (
    <NavigationContext.Provider
      value={{
        activeBrand,
        navVariant,
        isBurgerOpen,
        openBurger,
        closeBurger,
        toggleBurger,
        setActiveBrand,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

const DEFAULT_NAV: NavigationState = {
  activeBrand: "af",
  navVariant: "af-v0",
  isBurgerOpen: false,
  openBurger: () => {},
  closeBurger: () => {},
  toggleBurger: () => {},
  setActiveBrand: () => {},
};

export function useNavigation(): NavigationState {
  return useContext(NavigationContext) ?? DEFAULT_NAV;
}
