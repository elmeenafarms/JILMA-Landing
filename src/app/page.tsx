// src/app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sprout,
  PawPrint,
  Milk,
  Egg,
  ClipboardList,
  FlaskConical,
  Store,
  BarChart3,
  Shield,
  Users,
  Network,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  MapPin,
  Mail,
  TrendingUp,
  Leaf,
  BookOpenCheck,
  Home as HomeIcon,
  Layers,
  Code2,
  Terminal,
  Webhook,
  Download,
  KeyRound,
  FileJson,
} from "lucide-react";
import { SYSTEM_CONFIG } from "~/lib/config";

// ============================================================
// BRAND
// ============================================================

const BRAND = {
  green: "#1e3324",
  greenDark: "#15251a",
  greenLight: "#e9efe9",
  greenTint: "#c8d6cb",
  white: "#ffffff",
  grey: "#A1A1A1",
  greyLight: "#F4F4F4",
  black: "#111827",
  border: "#E5E7EB",
  body: "#4B5563",
  // Footer / dark sections — tinted from the brand so the palette stays coherent
  footerBg: "#0f1a13",
};

/** Brand strings, sourced from config so the landing page and the
 *  rest of the app stay in lockstep when the platform is rebranded. */
const APP_NAME = SYSTEM_CONFIG.name ?? "JLMS";
const APP_FULL_NAME =
  SYSTEM_CONFIG.fullName ?? "Jigawa Livestock Management System";
const APP_TAGLINE =
  SYSTEM_CONFIG.tagline ?? "Smart Agriculture Management Platform";
const APP_LOGO = SYSTEM_CONFIG.logo || "/uploads/logo.webp";
const APP_SUPPORT_EMAIL = SYSTEM_CONFIG.supportEmail ?? "support@jlms.ng";
const APP_DEVELOPER_URL = SYSTEM_CONFIG.developerUrl ?? "/developers";

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// ============================================================
// BRAND MARK — real logo, sourced from config
// ============================================================

function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-lg overflow-hidden"
      style={{ width: size, height: size, backgroundColor: BRAND.greenLight }}
    >
      <Image
        src={APP_LOGO}
        alt={`${APP_NAME} logo`}
        width={size}
        height={size}
        className="object-contain"
        priority
      />
    </div>
  );
}

// ============================================================
// BUTTON
// ============================================================

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "white";
  size?: "default" | "sm" | "lg" | "xl";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

function Button({
  children,
  className,
  variant = "primary",
  size = "default",
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  style: styleOverride,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";

  const variants = {
    primary: "text-white shadow-sm hover:shadow-lg",
    secondary: "text-white shadow-sm hover:shadow-md",
    outline: "border-2 bg-transparent hover:bg-[#e9efe9]",
    ghost: "text-gray-700 hover:bg-[#e9efe9]",
    white: "bg-white text-[#1e3324] shadow-sm hover:shadow-md",
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-12 rounded-xl px-8 text-base font-semibold",
    xl: "h-14 rounded-xl px-10 text-lg font-bold",
  };

  const baseStyle: React.CSSProperties = { ...styleOverride };
  if (variant === "primary") baseStyle.backgroundColor = BRAND.green;
  else if (variant === "secondary") baseStyle.backgroundColor = BRAND.greenDark;
  else if (variant === "outline") {
    baseStyle.borderColor = BRAND.green;
    baseStyle.color = BRAND.greenDark;
  } else if (variant === "ghost") baseStyle.color = BRAND.body;

  return (
    <button
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className,
      )}
      disabled={disabled || loading}
      style={baseStyle}
      onMouseEnter={(e) => {
        if (variant === "primary")
          e.currentTarget.style.backgroundColor = BRAND.greenDark;
        else if (variant === "secondary")
          e.currentTarget.style.backgroundColor = BRAND.green;
        else if (variant === "outline")
          e.currentTarget.style.backgroundColor = BRAND.greenLight;
        else if (variant === "ghost") {
          e.currentTarget.style.backgroundColor = BRAND.greenLight;
          e.currentTarget.style.color = BRAND.greenDark;
        }
      }}
      onMouseLeave={(e) => {
        if (variant === "primary")
          e.currentTarget.style.backgroundColor = BRAND.green;
        else if (variant === "secondary")
          e.currentTarget.style.backgroundColor = BRAND.greenDark;
        else if (variant === "outline")
          e.currentTarget.style.backgroundColor = "transparent";
        else if (variant === "ghost") {
          e.currentTarget.style.backgroundColor = "transparent";
          e.currentTarget.style.color = BRAND.body;
        }
      }}
      {...props}
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          {children}
        </>
      ) : (
        <>
          {leftIcon && (
            <span className={cn("inline-flex items-center", children ? "mr-2" : "")}>
              {leftIcon}
            </span>
          )}
          {children}
          {rightIcon && (
            <span className={cn("inline-flex items-center", children ? "ml-2" : "")}>
              {rightIcon}
            </span>
          )}
        </>
      )}
    </button>
  );
}

// ============================================================
// HEADER
// ============================================================

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: "#features", name: "Features" },
    { href: "#how", name: "How it works" },
    { href: "#developers", name: "Developers" },
    { href: "#trust", name: "Security" },
    { href: "#contact", name: "Contact" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-gray-200/80 py-2"
          : "bg-white/80 backdrop-blur-sm border-transparent py-4",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-4">
          <div className="flex items-center space-x-8">
            <Link
              className="group flex items-center space-x-2.5 text-2xl font-extrabold tracking-tight"
              style={{ color: BRAND.greenDark }}
              href="/"
            >
              <BrandMark size={40} />
              <span className="hidden sm:inline">{APP_NAME}</span>
            </Link>

            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative px-3 py-2 text-sm font-medium text-gray-600 transition-colors group"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = BRAND.greenDark)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#4B5563")
                  }
                >
                  {link.name}
                  <span
                    className="absolute bottom-0 left-3 right-3 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full"
                    style={{ backgroundColor: BRAND.green }}
                  />
                </Link>
              ))}
            </nav>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <Link href="http://localhost:3000/">
              <Button size="sm" variant="ghost" className="font-semibold">
                Sign in
              </Button>
            </Link>
            <Link href="http://localhost:3000/">
              <Button
                size="sm"
                variant="primary"
                rightIcon={
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                }
                className="group"
              >
                Get started
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg text-gray-700 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-out",
          mobileOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="border-t bg-white/98 backdrop-blur-md">
          <div className="flex flex-col p-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-base font-medium text-gray-700 py-3 px-4 rounded-lg"
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-gray-100 flex flex-col gap-2">
              <Link href="/login" onClick={() => setMobileOpen(false)}>
                <Button variant="outline" fullWidth>
                  Sign in
                </Button>
              </Link>
              <Link href="/signup" onClick={() => setMobileOpen(false)}>
                <Button
                  variant="primary"
                  fullWidth
                  rightIcon={<ArrowRight className="ml-2 h-4 w-4" />}
                >
                  Get started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

// ============================================================
// LIVESTOCK SVG BACKGROUND
// ============================================================

// NOTE: SVG data-URI uses %231e3324 = #1e3324 (brand green).
const LIVESTOCK_PATTERN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><g fill='%231e3324' opacity='0.055'><path d='M30 40c-4 0-7 1-9 3-2 1-3 3-3 6v10c0 2 1 4 3 5v6c0 1 1 2 2 2s2-1 2-2v-5h10v5c0 1 1 2 2 2s2-1 2-2v-6c2-1 3-3 3-5V49c0-3-1-5-3-6-2-2-5-3-9-3zM25 34c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2zm10 0c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2z'/><path d='M90 80c-2 0-3 1-3 2-1 1-1 2-1 3v5c0 1 0 2 1 2v3c0 1 0 1 1 1s1 0 1-1v-2h5v2c0 1 0 1 1 1s1 0 1-1v-3c1 0 1-1 1-2v-5c0-1 0-2-1-3 0-1-1-2-3-2z'/><circle cx='80' cy='40' r='3'/><circle cx='88' cy='40' r='3'/><circle cx='84' cy='44' r='2'/><ellipse cx='40' cy='90' rx='4' ry='2'/><ellipse cx='40' cy='96' rx='3' ry='2'/></g></svg>")`;

// ============================================================
// HERO CAROUSEL
// ============================================================

interface Slide {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

const SLIDES: Slide[] = [
  {
    src: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80",
    alt: "Cattle grazing in an open pasture at golden hour",
    title: "Cattle, goats, sheep, camels",
    subtitle:
      "Ruminant herds registered, tagged, and tracked from birth to sale.",
  },
  {
    src: "https://images.unsplash.com/photo-1612170153139-6f881ff067e0?auto=format&fit=crop&w=1200&q=80",
    alt: "Free-range poultry in a farmyard",
    title: "Chickens, ducks, guinea fowl, turkeys",
    subtitle:
      "Poultry flocks counted and kept current, with egg collection logged per session.",
  },
  {
    src: "https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=1200&q=80",
    alt: "Calf standing with a cow in the field",
    title: "Fish, pigs, rabbits, horses",
    subtitle:
      "Every species the platform supports, each with its own production surface.",
  },
];

function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = SLIDES.length;

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, total]);

  const go = (next: number) => {
    setIndex((next + total) % total);
  };

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-2xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] w-full bg-gray-100">
        {SLIDES.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.src}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-in-out",
                active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none",
              )}
              aria-hidden={!active}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          );
        })}

        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/55 to-transparent z-10 pointer-events-none" />

        <div className="absolute left-4 right-4 bottom-4 z-20">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md mb-2"
            style={{ backgroundColor: "rgba(30,51,36,0.9)" }}
          >
            <PawPrint className="h-3 w-3" />
            {SLIDES[index].title}
          </div>
          <p className="text-sm text-white/95 max-w-sm drop-shadow-sm">
            {SLIDES[index].subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => go(index - 1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-gray-800 shadow-md opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300"
          aria-label="Previous slide"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-gray-800 shadow-md opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300"
          aria-label="Next slide"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-2 z-20 flex justify-center gap-1.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === index ? "22px" : "8px",
              backgroundColor:
                i === index ? BRAND.green : "rgba(255,255,255,0.55)",
            }}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </div>
  );
}

// ============================================================
// PUBLIC STATS — live counts for the hero
// ============================================================

interface PlatformStats {
  animals: number | null;
  users: number | null;
  farms: number | null;
}

const EMPTY_STATS: PlatformStats = { animals: null, users: null, farms: null };

function usePlatformStats(): { stats: PlatformStats; loading: boolean } {
  const [stats, setStats] = useState<PlatformStats>(EMPTY_STATS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/stats", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Partial<PlatformStats>) => {
        if (cancelled) return;
        setStats({
          animals: typeof data.animals === "number" ? data.animals : null,
          users: typeof data.users === "number" ? data.users : null,
          farms: typeof data.farms === "number" ? data.farms : null,
        });
      })
      .catch(() => {
        // silent — keep placeholders on error
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { stats, loading };
}

/** Format a count for display: 1,204 · 12.3K · 4.5M */
function formatCount(n: number | null): string {
  if (n === null) return "—";
  if (n < 1000) return n.toLocaleString();
  if (n < 1_000_000) {
    const v = n / 1000;
    return `${v >= 100 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")}K`;
  }
  const v = n / 1_000_000;
  return `${v >= 100 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")}M`;
}

// ============================================================
// HERO STATS — live counts (animals, users, farms)
// ============================================================

function HeroStats() {
  const { stats, loading } = usePlatformStats();

  const items = [
    { label: "Animals registered", value: stats.animals },
    { label: "Users on the platform", value: stats.users },
    { label: "Farms on the registry", value: stats.farms },
  ];

  return (
    <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100">
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <div
            className={cn(
              "text-2xl font-bold text-gray-900 tabular-nums transition-opacity duration-300",
              loading ? "opacity-40 animate-pulse" : "opacity-100",
            )}
          >
            {loading ? "…" : formatCount(item.value)}
          </div>
          <div className="text-xs text-gray-600 truncate">{item.label}</div>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// HERO
// ============================================================

function HeroSection() {
  return (
    <section className="relative bg-white pt-20 pb-16 md:pt-24 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: LIVESTOCK_PATTERN,
            backgroundSize: "120px 120px",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(30,51,36,0.10), rgba(30,51,36,0.02) 55%, transparent 85%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
                Every animal, every farm,{" "}
                <span style={{ color: BRAND.green }}>one record</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl">
                {APP_NAME} brings livestock records, farms and units, production
                (milk, eggs), forage data, marketplace listings, and
                traceability into one platform — built for farmers,
                cooperatives, and researchers across Jigawa State.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/signup">
                <Button
                  size="lg"
                  variant="primary"
                  className="min-w-[160px] group"
                >
                  Create an account
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="min-w-[160px]">
                  Sign in
                </Button>
              </Link>
            </div>

            <HeroStats />
          </div>

          <div className="relative">
            <div
              className="absolute -inset-6 rounded-[2.5rem] -z-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(30,51,36,0.20), rgba(30,51,36,0.02) 60%, rgba(30,51,36,0.14))",
                filter: "blur(28px)",
              }}
            />
            <HeroCarousel />
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-16">
          {[
            "Animal registry",
            "Farms & units",
            "Milk & eggs",
            "Forage Atlas",
            "Marketplace",
            "Affiliation network",
            "Traceability",
            "Open API",
          ].map((feature) => (
            <div
              key={feature}
              className="px-4 py-2 rounded-full text-sm text-gray-600 backdrop-blur-sm"
              style={{ backgroundColor: "rgba(255,255,255,0.7)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = BRAND.greenLight;
                e.currentTarget.style.color = BRAND.greenDark;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.7)";
                e.currentTarget.style.color = BRAND.body;
              }}
            >
              {feature}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FEATURES
// ============================================================

function FeaturesSection() {
  const features = [
    {
      icon: Sprout,
      title: "Farms & units",
      description:
        "Register farms, split them into units (ranches, poultry houses, ponds, or generic management units), and keep the whole physical operation in one view.",
      color: "#1e3324",
      tint: "#e9efe9",
    },
    {
      icon: PawPrint,
      title: "Animal registry",
      description:
        "Fourteen species, individual animals or flocks. Visual tags, RFID, NFC, brands, and virtual QR identifiers that resolve to the animal's full record.",
      color: "#1e3324",
      tint: "#e9efe9",
    },
    {
      icon: Milk,
      title: "Milk production",
      description:
        "Log milking sessions across the herd — litres, fat, protein, and somatic cell counts — tied to the animal that produced them.",
      color: "#2196f3",
      tint: "#e8f2fc",
    },
    {
      icon: Egg,
      title: "Egg collection",
      description:
        "Log egg sessions by size, grade, and disposition (sold, hatched, stored). Every record ties back to a specific bird when you want per-bird tracking.",
      color: "#f59e0b",
      tint: "#fef5e6",
    },
    {
      icon: Leaf,
      title: "Forage Atlas",
      description:
        "Jigawa-specific forage data — species, dry matter, crude protein, seasonal availability — mapped down to LGA level.",
      color: "#10b981",
      tint: "#e8f7f0",
    },
    {
      icon: Store,
      title: "Marketplace",
      description:
        "List livestock, forage, feed, milk, and eggs. Make offers, negotiate, and complete orders inside the same tenant that ran the batch.",
      color: "#1e3324",
      tint: "#e9efe9",
    },
    {
      icon: ClipboardList,
      title: "Processing & quality",
      description:
        "Log batches by animal, animal lot, or forage lot. Attach quality inspections, certificates, and flagged batches.",
      color: "#9c27b0",
      tint: "#f3e8f8",
    },
    {
      icon: Network,
      title: "Affiliation network",
      description:
        "Cooperatives affiliate their members. Institutions affiliate researchers. Access is scoped per affiliation, with data sharing controls.",
      color: "#6366f1",
      tint: "#eef0ff",
    },
    {
      icon: BookOpenCheck,
      title: "Registry & traceability",
      description:
        "Every animal has a public identifier URL with a QR code. Every movement, treatment, and sale is on its trail. Exportable for compliance.",
      color: "#1e3324",
      tint: "#e9efe9",
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What&apos;s in the platform
          </h2>
          <p className="text-lg text-gray-600">
            Nine modules that cover a livestock operation from registration to
            traceability, across every species.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="inline-flex p-3 rounded-xl mb-4"
                  style={{ backgroundColor: f.tint, color: f.color }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// HOW IT WORKS
// ============================================================

function HowItWorksSection() {
  const steps = [
    {
      n: "1",
      title: "Create your workspace",
      description:
        "Sign up as a farmer, individual, organisation, institution, or researcher. Your workspace is scoped to your organisation and ready in seconds.",
    },
    {
      n: "2",
      title: "Register farms and units",
      description:
        "Add farms and their units. Assign animals to a unit. Every record — health, movement, production — hangs off the unit and the farm.",
    },
    {
      n: "3",
      title: "Log production",
      description:
        "Milking sessions, egg collections, health events, weights, breeding. Each one writes to the animal's record and rolls up to the dashboard.",
    },
    {
      n: "4",
      title: "Sell and trace",
      description:
        "List on the marketplace, receive offers, complete orders. Every animal carries a QR code that resolves to its public trail.",
    },
  ];

  return (
    <section
      id="how"
      className="py-16 md:py-24"
      style={{ backgroundColor: BRAND.greyLight }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How it works
          </h2>
          <p className="text-lg text-gray-600">
            Four steps from a new workspace to your first sale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white mb-4"
                style={{ backgroundColor: BRAND.green }}
              >
                {s.n}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// DEVELOPERS SECTION
// ============================================================

function DevelopersSection() {
  const cards = [
    {
      icon: Code2,
      title: "Open REST API",
      description:
        "Eleven endpoints covering identity, farms, units, animals, events, health, and RFID scans. Bearer API keys, cursor pagination, consistent JSON errors.",
      ctaLabel: "Read the API reference",
      href: "/docs/api",
    },
    {
      icon: KeyRound,
      title: "Scoped API keys",
      description:
        "Generate keys from your dashboard settings. Each key carries only the scopes you grant — read-only, ingest-only, or full write. Rotate or revoke any time.",
      ctaLabel: "Manage keys",
      href: "/dashboard/settings/api-keys",
    },
    {
      icon: FileJson,
      title: "OpenAPI 3.0 spec",
      description:
        "Download a machine-readable spec and import it into Postman, Insomnia, or any OpenAPI-compatible generator to scaffold clients in the language of your choice.",
      ctaLabel: "Download openapi.json",
      href: "/openapi.json",
    },
  ];

  return (
    <section id="developers" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium mb-4"
            style={{
              backgroundColor: BRAND.greenLight,
              borderColor: BRAND.greenTint,
              color: BRAND.greenDark,
            }}
          >
            <Code2 className="h-3.5 w-3.5" />
            Built for developers
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Build on top of the platform
          </h2>
          <p className="text-lg text-gray-600">
            Every dataset in {APP_NAME} is available over a documented REST API.
            Pull animal records into your ERP, push RFID scans from your readers,
            or sync production into your own analytics stack.
          </p>
        </div>

        {/* Three cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.title}
                href={c.href}
                className="group relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: BRAND.border }}
              >
                <div
                  className="inline-flex p-3 rounded-xl mb-4"
                  style={{
                    backgroundColor: BRAND.greenLight,
                    color: BRAND.green,
                  }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {c.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">
                  {c.description}
                </p>
                <div
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all"
                  style={{ color: BRAND.green }}
                >
                  {c.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Code sample card */}
        <div className="mt-10 grid lg:grid-cols-2 gap-6 items-center">
          <div className="rounded-2xl border bg-white p-6" style={{ borderColor: BRAND.border }}>
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="h-4 w-4" style={{ color: BRAND.green }} />
              <span
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: BRAND.grey }}
              >
                Quickstart
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Fetch an animal by any of its identifiers — RFID, NFC, visual tag,
              brand, or microchip. The response is the same as the animal detail
              page in the app.
            </p>
            <div
              className="overflow-x-auto rounded-lg p-4 text-xs leading-relaxed font-mono"
              style={{ backgroundColor: "#0f1a13", color: "#A7F3D0" }}
            >
              <div>
                <span style={{ color: "#6EE7B7" }}>curl</span> \
              </div>
              <div className="ml-2">
                https://jlms.com/api/v1/animals/by-tag/E28011706... \
              </div>
              <div className="ml-2">
                -H{" "}
                <span style={{ color: "#FCD34D" }}>
                  &quot;Authorization: Bearer rdr_live_...&quot;
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Webhook
                className="mt-0.5 h-5 w-5 flex-shrink-0"
                style={{ color: BRAND.green }}
              />
              <div>
                <h4 className="font-semibold text-gray-900">
                  RFID &amp; NFC ingestion
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  Point your readers at the ingest endpoint with a scoped key.
                  Scans are matched to animals automatically and stored for
                  audit.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Download
                className="mt-0.5 h-5 w-5 flex-shrink-0"
                style={{ color: BRAND.green }}
              />
              <div>
                <h4 className="font-semibold text-gray-900">
                  Consistent contracts
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  Same JSON envelope across every endpoint. Same error shape.
                  Same cursor pagination. No surprises between modules.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield
                className="mt-0.5 h-5 w-5 flex-shrink-0"
                style={{ color: BRAND.green }}
              />
              <div>
                <h4 className="font-semibold text-gray-900">
                  Tenant-scoped by default
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  Every request is scoped to the tenant that owns the key. One
                  key can never reach another tenant&apos;s data.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/docs/api">
            <Button
              size="lg"
              variant="primary"
              className="min-w-[200px] group"
            >
              Read the API docs
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
          <Link href="/dashboard/settings/api-keys">
            <Button size="lg" variant="outline" className="min-w-[200px]">
              Create an API key
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// TRUST
// ============================================================

function TrustSection() {
  const points = [
    {
      icon: Shield,
      title: "Tenant isolation",
      body: "Every query is scoped to your tenant. Nothing crosses between organisations unless you explicitly affiliate.",
    },
    {
      icon: Users,
      title: "Role-based access",
      body: "Owners, members, and field staff see different things. API keys carry explicit scopes so integrations can be read-only.",
    },
    {
      icon: KeyRound,
      title: "Scoped API keys",
      body: "Every API key you issue carries only the scopes you grant it. Revoke a key without affecting the rest of the workspace.",
    },
    {
      icon: BarChart3,
      title: "Audit trail",
      body: "Every state change is recorded — who did it, what changed, when. Exportable for compliance and internal review.",
    },
    {
      icon: Layers,
      title: "Consistent numbers",
      body: "Reports, dashboards, and exports all draw from the same source. No reconciliation between screens.",
    },
    {
      icon: FileJson,
      title: "OpenAPI 3.0 spec",
      body: "The full API surface is published as a machine-readable spec. Generate clients, mocks, and contract tests from it directly.",
    },
  ];

  return (
    <section id="trust" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Built for operations that get audited
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Whether you&apos;re a cooperative with 200 members or a research
              institution tracking a study cohort, the data needs to hold up.
              Every action is logged. Every scope is enforced. Every number
              comes from the same place.
            </p>

            <div className="space-y-4">
              {points.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.title} className="flex items-start gap-4">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg shrink-0"
                      style={{
                        backgroundColor: BRAND.greenLight,
                        color: BRAND.green,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {p.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">{p.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="rounded-2xl border p-8"
            style={{
              backgroundColor: BRAND.greenLight,
              borderColor: BRAND.greenTint,
            }}
          >
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle2
                className="h-5 w-5"
                style={{ color: BRAND.greenDark }}
              />
              <span
                className="text-sm font-semibold"
                style={{ color: BRAND.greenDark }}
              >
                Ready to run
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Start with your workspace. Grow into a network.
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Use it solo, or use it as the umbrella for your members. Add
              modules as your operation grows. Leave the rest hidden until you
              need it.
            </p>
            <div className="space-y-2 text-sm">
              {[
                "Self-registration for farmers and organisations",
                "Role-scoped access across the whole workspace",
                "Open REST API for integrations",
                "Free to start — no card required",
              ].map((t) => (
                <div key={t} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0"
                    style={{ color: BRAND.green }}
                  />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CTA
// ============================================================

function CtaSection() {
  return (
    <section
      className="py-16 md:py-24"
      style={{ backgroundColor: BRAND.greenDark }}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <TrendingUp
          className="h-10 w-10 mx-auto mb-4"
          style={{ color: BRAND.greenTint }}
        />
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Give every animal a real record
        </h2>
        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
          Create an account, add your first farm, and register your animals in
          under ten minutes.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/signup">
            <Button size="lg" variant="white" className="min-w-[180px] group">
              Create an account
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
          <Link href="/login">
            <Button
              size="lg"
              variant="outline"
              className="min-w-[180px]"
              style={{ borderColor: BRAND.white, color: BRAND.white }}
            >
              Sign in
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================

function Footer() {
  return (
    <footer
      id="contact"
      className="text-gray-300 py-12"
      style={{ backgroundColor: BRAND.footerBg }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <BrandMark size={32} />
              <h3 className="text-lg font-bold text-white">{APP_NAME}</h3>
            </div>
            <p className="text-gray-400 text-sm">{APP_TAGLINE}.</p>
            <p className="text-gray-400 text-sm mt-2">{APP_FULL_NAME}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#features" className="hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#how" className="hover:text-white">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="#trust" className="hover:text-white">
                  Security
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/login" className="hover:text-white">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-white">
                  Sign up
                </Link>
              </li>
              <li>
                <Link
                  href={APP_DEVELOPER_URL}
                  className="hover:text-white inline-flex items-center gap-1"
                >
                  Developers
                  <Code2 className="h-3 w-3" />
                </Link>
              </li>
              <li>
                <Link href="/docs/api" className="hover:text-white">
                  API reference
                </Link>
              </li>
              <li>
                <Link
                  href={SYSTEM_CONFIG.supportUrl ?? "/support"}
                  className="hover:text-white"
                >
                  Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin
                  className="h-4 w-4 mt-0.5 shrink-0"
                  style={{ color: BRAND.greenTint }}
                />
                <span className="text-gray-400">Jigawa State, Nigeria</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail
                  className="h-4 w-4 shrink-0"
                  style={{ color: BRAND.greenTint }}
                />
                <a
                  href={`mailto:${APP_SUPPORT_EMAIL}`}
                  className="text-gray-400 hover:text-white"
                >
                  {APP_SUPPORT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* NITDA / RegDIIP credit — required on every page footer */}
        <div className="mt-10 flex justify-center">
          <p className="text-xs text-center tracking-wide text-gray-400">
            Supported by{" "}
            <span className="font-semibold" style={{ color: BRAND.greenTint }}>
              NITDA
            </span>{" "}
            under RegDIIP.
          </p>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {APP_FULL_NAME}. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm">
            <Link
              href={SYSTEM_CONFIG.termsUrl ?? "/terms"}
              className="text-gray-400 hover:text-white"
            >
              Terms
            </Link>
            <Link
              href={SYSTEM_CONFIG.privacyUrl ?? "/privacy"}
              className="text-gray-400 hover:text-white"
            >
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// SCROLL TO TOP
// ============================================================

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", toggle);
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-all hover:shadow-xl"
      style={{ backgroundColor: BRAND.green }}
      aria-label="Scroll to top"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

// ============================================================
// PAGE
// ============================================================

export default function LandingPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <DevelopersSection />
        <TrustSection />
        {/* <CtaSection /> */}
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}