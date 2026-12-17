// src/app/page.client.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  MapPin,
  Mail,
  Building2,
  Stethoscope,
  Warehouse,
  HandCoins,
  GraduationCap,
  HeartPulse,
  Phone,
  FileText,
  Megaphone,
  Scale,
  Landmark,
  Dna,
  Beef,
  Milk,
  Store,
  Users,
  Shield,
  Database,
  QrCode,
  BarChart3,
  Network,
  Layers,
  KeyRound,
} from "lucide-react";

// ============================================================
// BRAND — Ministry palette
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
  footerBg: "#0f1a13",
  gold: "#a4823c",
  goldLight: "#f5eddc",
};

const APP_NAME = "Jigawa State Ministry of Livestock Development";
const APP_SHORT = "JMLD";
const APP_FULL_NAME = "Jigawa State Ministry of Livestock Development";
const APP_LOGO = "/uploads/logo.webp";
const APP_SUPPORT_EMAIL = "";
const APP_PHONE = "+234";
const APP_ADDRESS = "New Secretariat Complex, 3 Arms Zone, Dutse, Jigawa State";

const JILMA_NAME = "Jigawa State Ministry of Livestock Development";
const JILMA_FULL = "Jigawa State Ministry of Livestock Development";
const JILMA_URL = "https://jilma.jigawastate.gov.ng";

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// ============================================================
// BRAND MARK
// ============================================================

function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-lg overflow-hidden"
      style={{ width: size, height: size, backgroundColor: BRAND.greenLight }}
    >
      <Image
        src={APP_LOGO}
        alt={`${APP_SHORT} logo`}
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
// GOVERNMENT BANNER
// ============================================================

function GovernmentBanner() {
  return (
    <div
      className="text-white text-xs"
      style={{ backgroundColor: BRAND.greenDark }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-9 items-center justify-between">
          <div className="flex items-center gap-2">
            <Landmark className="h-3.5 w-3.5" style={{ color: BRAND.greenTint }} />
            <span className="font-medium">
              An official website of the Jigawa State Government
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-white/80">
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              {APP_PHONE}
            </span>
            <span className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              {APP_SUPPORT_EMAIL}
            </span>
          </div>
        </div>
      </div>
    </div>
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
    { href: "#mandate", name: "Mandate" },
    { href: "#jilma", name: "JILMA" },
    { href: "#services", name: "Programmes" },
    { href: "#ranches", name: "Ranches" },
    { href: "#news", name: "News" },
    { href: "#contact", name: "Contact" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-gray-200/80 py-2"
          : "bg-white/90 backdrop-blur-sm border-transparent py-3",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center space-x-8">
            <Link
              className="group flex items-center space-x-3"
              style={{ color: BRAND.greenDark }}
              href="/"
            >
              <BrandMark size={44} />
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold">Jigawa State</span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500">
                  Ministry of Livestock Development
                </span>
              </div>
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
            <Link href="#contact">
              <Button size="sm" variant="ghost" className="font-semibold">
                Contact
              </Button>
            </Link>
            <Link href={JILMA_URL} target="_blank" rel="noopener noreferrer">
              <Button
                size="sm"
                variant="primary"
                rightIcon={
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                }
                className="group"
              >
                JILMA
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
              <Link href="#contact" onClick={() => setMobileOpen(false)}>
                <Button variant="outline" fullWidth>
                  Contact the ministry
                </Button>
              </Link>
              <Link
                href={JILMA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
              >
                <Button
                  variant="primary"
                  fullWidth
                  rightIcon={<ArrowRight className="ml-2 h-4 w-4" />}
                >
                  JILMA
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
// HERO — background carousel + JILMA button
// ============================================================

const HERO_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=2000&q=80",
    alt: "Cattle grazing in an open pasture at golden hour",
  },
  {
    src: "https://images.unsplash.com/photo-1612170153139-6f881ff067e0?auto=format&fit=crop&w=2000&q=80",
    alt: "Free-range poultry in a farmyard",
  },
  {
    src: "https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=2000&q=80",
    alt: "Calf standing with a cow in the field",
  },
];

function HeroSection() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = HERO_SLIDES.length;

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 6000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [total]);

  const whatWeDo = [
    {
      icon: FileText,
      title: "Policy formulation",
      description:
        "Developing and implementing livestock policies, strategies, and regulations for the state.",
    },
    {
      icon: Stethoscope,
      title: "Animal health services",
      description:
        "Preventing and controlling livestock diseases through veterinary clinics, vaccination, and surveillance.",
    },
    {
      icon: Dna,
      title: "Breeding and improvement",
      description:
        "Operating breeding centres and improvement programmes to raise productivity of local breeds.",
    },
    {
      icon: Warehouse,
      title: "Ranch development",
      description:
        "Planning, developing, and managing grazing reserves and modern ranches across the state.",
    },
  ];

  return (
    <section className="relative overflow-hidden min-h-[600px] lg:min-h-[680px]">
      {/* Background carousel */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.src}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000 ease-in-out",
                active ? "opacity-100 z-10" : "opacity-0 z-0",
              )}
              aria-hidden={!active}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          );
        })}

        {/* Dark green overlay for legibility */}
        <div
          className="absolute inset-0 z-20"
          style={{
            background:
              "linear-gradient(105deg, rgba(15,26,19,0.92) 0%, rgba(15,26,19,0.78) 35%, rgba(15,26,19,0.45) 65%, rgba(15,26,19,0.25) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center py-16 md:py-24 min-h-[600px] lg:min-h-[680px]">
          {/* Left: institutional copy */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-5">
              {/* <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: "rgba(200,214,203,0.15)",
                  color: BRAND.greenTint,
                  border: `1px solid rgba(200,214,203,0.3)`,
                }}
              >
                <Building2 className="h-3.5 w-3.5" />
                Jigawa State Government · Ministry of Livestock Development
              </div> */}

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                Building a modern{" "}
                <span style={{ color: BRAND.greenTint }}>livestock economy</span>{" "}
                for Jigawa State
              </h1>

              <p className="text-lg sm:text-xl text-white/90 max-w-2xl leading-relaxed">
                The Ministry of Livestock Development is responsible for
                formulating and implementing policies on livestock production,
                animal health, ranching, breeding, and the development of the
                livestock value chain across Jigawa State.
              </p>
            </div>

            {/* Single JILMA button */}
            <div className="flex flex-wrap gap-4">
              <Link
                href={JILMA_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="white"
                  className="min-w-[200px] group"
                >
                  <Database className="mr-2 h-4 w-4" />
                  JILMA
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
            </div>

            {/* Commissioner's note */}
            <div
              className="rounded-xl p-5 max-w-xl backdrop-blur-sm"
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                  style={{
                    backgroundColor: BRAND.greenTint,
                    color: BRAND.greenDark,
                  }}
                >
                  SA
                </div>
                <div>
                  <p className="text-sm text-white/90 italic leading-relaxed">
                    &ldquo;Our goal is to transform livestock from a
                    subsistence activity into a modern, profitable, and
                    sustainable industry — one that creates jobs, feeds our
                    people, and keeps livestock wealth in Jigawa.&rdquo;
                  </p>
                  <p className="mt-2 text-xs text-white/60">
                    Prof. Salim Abdulrahman · Honourable Commissioner
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: "What we do" — mandate at a glance */}
          <div className="lg:col-span-6 lg:pl-8">
            <div
              className="rounded-2xl p-6 backdrop-blur-md"
              style={{
                backgroundColor: "rgba(15,26,19,0.55)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <div className="flex items-center gap-2 mb-5">
                <FileText
                  className="h-4 w-4"
                  style={{ color: BRAND.greenTint }}
                />
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  What we do
                </span>
              </div>

              <div className="space-y-3">
                {whatWeDo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-xl p-3.5 transition-colors"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                        style={{
                          backgroundColor: "rgba(200,214,203,0.15)",
                          color: BRAND.greenTint,
                        }}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white leading-tight">
                          {item.title}
                        </div>
                        <p className="mt-1 text-xs text-white/70 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href="#services"
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium hover:gap-2 transition-all"
                style={{ color: BRAND.greenTint }}
              >
                View all programmes
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel indicator dots */}
      <div className="absolute inset-x-0 bottom-6 z-30 flex justify-center gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === index ? "28px" : "10px",
              backgroundColor:
                i === index ? BRAND.greenTint : "rgba(255,255,255,0.4)",
            }}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </section>
  );
}

// ============================================================
// JILMA SECTION
// ============================================================

function JilmaSection() {
  const capabilities = [
    {
      icon: Database,
      title: "Animal registry",
      description:
        "Every animal registered with a unique identifier — visual tag, RFID, NFC, brand, or QR code. The registry is the single source of truth for the state's livestock population.",
    },
    {
      icon: QrCode,
      title: "Traceability",
      description:
        "Every movement, treatment, and sale is recorded against the animal's trail. Exportable for compliance, disease surveillance, and market access.",
    },
    {
      icon: Stethoscope,
      title: "Animal health records",
      description:
        "Vaccination history, treatments, and health events linked to each animal. Supports the ministry's veterinary network across all 27 LGAs.",
    },
    {
      icon: BarChart3,
      title: "Production data",
      description:
        "Milk sessions, egg collections, weights, and breeding records — rolled up from farms and ranches to the ministry dashboard.",
    },
    {
      icon: Network,
      title: "Affiliation network",
      description:
        "Cooperatives, institutions, and local governments connected to their members. Access is scoped per affiliation with data-sharing controls.",
    },
    {
      icon: Store,
      title: "Marketplace",
      description:
        "Livestock, forage, feed, milk, and eggs listed and traded within the platform. Offers, orders, and reviews stay inside the same tenant that ran the batch.",
    },
  ];

  return (
    <section id="jilma" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium mb-4"
            style={{
              backgroundColor: BRAND.greenLight,
              borderColor: BRAND.greenTint,
              color: BRAND.greenDark,
            }}
          >
            <Database className="h-3.5 w-3.5" />
            A platform under the ministry
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {JILMA_NAME}
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            {JILMA_FULL}
          </p>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            The digital backbone of the ministry&apos;s livestock transformation
            agenda — registering animals, recording production, connecting
            farmers to markets, and keeping every step traceable from birth to
            sale.
          </p>
        </div>

        {/* Capabilities grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {capabilities.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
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
                <p className="text-sm text-gray-600 leading-relaxed">
                  {c.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA panel */}
        <div
          className="rounded-2xl border p-8 md:p-10"
          style={{
            backgroundColor: BRAND.greenLight,
            borderColor: BRAND.greenTint,
          }}
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield
                  className="h-5 w-5"
                  style={{ color: BRAND.greenDark }}
                />
                <span
                  className="text-sm font-semibold"
                  style={{ color: BRAND.greenDark }}
                >
                  Built for the ministry&apos;s mandate
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                One platform. Every animal. Every record.
              </h3>
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                {JILMA_NAME} is the operational platform through which the
                ministry delivers its digital traceability, animal health, and
                market access programmes. It is tenant-isolated by default,
                role-scoped across every workspace, and open to integrations
                through a documented REST API.
              </p>
              <div className="space-y-2 text-sm">
                {[
                  "Tenant-isolated data — every query scoped to the owning workspace",
                  "Role-based access across owners, staff, and field officers",
                  "Scoped API keys for integrations and RFID ingestion",
                  "OpenAPI 3.0 spec for client generation and contract testing",
                ].map((t) => (
                  <div
                    key={t}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: BRAND.green }}
                    />
                    {t}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href={JILMA_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="primary"
                  fullWidth
                  className="group"
                >
                  Open JILMA
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
              <Link href="/auth/sign-in">
                <Button size="lg" variant="outline" fullWidth>
                  Sign in to JILMA
                </Button>
              </Link>
              <p className="text-xs text-gray-500 text-center mt-2">
                {JILMA_URL.replace("https://", "")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// MANDATE
// ============================================================

function MandateSection() {
  return (
    <section id="mandate" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium mb-4"
              style={{
                backgroundColor: BRAND.greenLight,
                borderColor: BRAND.greenTint,
                color: BRAND.greenDark,
              }}
            >
              <Scale className="h-3.5 w-3.5" />
              Statutory mandate
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              What the ministry is responsible for
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              The Ministry of Livestock Development was established to provide
              policy direction, technical oversight, and public services for
              the livestock sector in Jigawa State.
            </p>
            <p className="text-base text-gray-600">
              Its work spans animal health, production, breeding, ranching,
              market infrastructure, and the regulation of livestock movement
              and trade — with the goal of turning the state&apos;s large
              livestock population into shared economic value.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: FileText,
                  title: "Policy formulation",
                  body: "Developing and implementing livestock policies, strategies, and regulations for the state.",
                },
                {
                  icon: Stethoscope,
                  title: "Animal health services",
                  body: "Preventing and controlling livestock diseases through veterinary clinics, vaccination, and surveillance.",
                },
                {
                  icon: Dna,
                  title: "Breeding and improvement",
                  body: "Operating breeding centres and improvement programmes to raise productivity of local breeds.",
                },
                {
                  icon: Warehouse,
                  title: "Ranch development",
                  body: "Planning, developing, and managing grazing reserves and modern ranches across the state.",
                },
                {
                  icon: Store,
                  title: "Market infrastructure",
                  body: "Developing and regulating livestock markets, abattoirs, and processing facilities.",
                },
                {
                  icon: Users,
                  title: "Extension and training",
                  body: "Training herders, farmers, and field staff in modern livestock management practices.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                  >
                    <div
                      className="inline-flex p-2.5 rounded-lg mb-3"
                      style={{
                        backgroundColor: BRAND.greenLight,
                        color: BRAND.green,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SERVICES / PROGRAMMES
// ============================================================

function ServicesSection() {
  const services = [
    {
      icon: Warehouse,
      title: "Cattle ranching",
      description:
        "Three modern ranches across the three senatorial districts — Sankara (Ringim), Kashamai (Kafin Hausa), and Kukar Mekiya (Kiyawa). Each covers 510 hectares and is designed for 3,000 households with pasture, water points, veterinary clinics, schools, and healthcare.",
      color: "#1e3324",
      tint: "#e9efe9",
    },
    {
      icon: Dna,
      title: "Breeding centres",
      description:
        "Reviving livestock improvement and breeding centres at Gumel, Birniwa, and Kazaure. The Gumel centre is being upgraded with perimeter fencing under the 2026 capital programme.",
      color: "#1e3324",
      tint: "#e9efe9",
    },
    {
      icon: Stethoscope,
      title: "Veterinary services",
      description:
        "Veterinary clinics in all 27 local government areas, seven zonal clinics, and a central referral veterinary centre in Dutse. Mobile veterinary services and vaccination programmes are being expanded alongside.",
      color: "#2196f3",
      tint: "#e8f2fc",
    },
    {
      icon: Beef,
      title: "Meat processing",
      description:
        "Zonal abattoirs and slaughter slabs across constituencies, with a pilot modern abattoir planned for Maigatari. The goal is to process beef, dairy, and leather locally instead of exporting live animals.",
      color: "#f59e0b",
      tint: "#fef5e6",
    },
    {
      icon: Milk,
      title: "Dairy development",
      description:
        "Sub-ranches attached to dairy and pastoral production. Local milk processing is a priority — Nigeria spent about $1.5 billion on milk imports in 2020, and Jigawa aims to capture part of that demand.",
      color: "#10b981",
      tint: "#e8f7f0",
    },
    {
      icon: HandCoins,
      title: "Women and youth empowerment",
      description:
        "The ministry supports livestock empowerment programmes for women and youths, including cattle and goat distribution schemes designed to build household income and create new smallholders.",
      color: "#1e3324",
      tint: "#e9efe9",
    },
    {
      icon: GraduationCap,
      title: "Training and retraining",
      description:
        "The ministry has competent veterinary doctors but needs to train and retrain middle and lower cadre staff to staff the expanding network of clinics and ranches.",
      color: "#9c27b0",
      tint: "#f3e8f8",
    },
    {
      icon: HeartPulse,
      title: "Farmer-herder peace",
      description:
        "Organised ranching is the ministry's primary strategy for reducing clashes between farmers and herders. By providing settled, well-equipped grazing areas, the ministry aims to reduce indiscriminate cattle movement and crop destruction.",
      color: "#6366f1",
      tint: "#eef0ff",
    },
    {
      icon: Store,
      title: "Maigatari market",
      description:
        "Established in 1929, Maigatari International Livestock Market spans about 40 hectares and trades an estimated ₦7 billion weekly. The ministry is working with federal partners to transform it into a modern processing and export hub.",
      color: "#1e3324",
      tint: "#e9efe9",
    },
  ];

  return (
    <section
      id="services"
      className="py-16 md:py-24"
      style={{ backgroundColor: BRAND.greyLight }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Programmes and services
          </h2>
          <p className="text-lg text-gray-600">
            Nine priority areas through which the ministry delivers on its
            mandate to the people of Jigawa State.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="inline-flex p-3 rounded-xl mb-4"
                  style={{ backgroundColor: s.tint, color: s.color }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {s.description}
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
// RANCHES
// ============================================================

function RanchesSection() {
  const ranches = [
    {
      name: "Sankara Grazing Reserve",
      lga: "Ringim",
      status: "Pilot",
      detail:
        "510 hectares, designed for 3,000 households. Pasture, water points, veterinary clinic, school, and market access.",
    },
    {
      name: "Kashamai Grazing Reserve",
      lga: "Kafin Hausa",
      status: "Pilot",
      detail:
        "510 hectares, designed for 3,000 households. Part of the ₦4.5bn ranch project within the ₦17.2bn 2026 livestock budget.",
    },
    {
      name: "Kukar Mekiya",
      lga: "Kiyawa",
      status: "Pilot",
      detail:
        "510 hectares, designed for 3,000 households. One of three ranches spanning the state's three senatorial districts.",
    },
  ];

  return (
    <section id="ranches" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Three ranches, three senatorial districts
          </h2>
          <p className="text-lg text-gray-600">
            The ₦4.5 billion ranch project is the ministry&apos;s flagship
            intervention — designed to settle herders, improve animal welfare,
            and reduce farmer-herder conflict.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {ranches.map((r) => (
            <div
              key={r.name}
              className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm"
            >
              <div
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider mb-4"
                style={{
                  backgroundColor: BRAND.greenLight,
                  color: BRAND.greenDark,
                }}
              >
                <Warehouse className="h-3 w-3" />
                {r.status}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                {r.name}
              </h3>
              <p className="text-sm font-medium text-gray-500 mb-3">
                {r.lga} LGA
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                {r.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-white border border-gray-200 p-6 max-w-3xl mx-auto">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="h-5 w-5 shrink-0 mt-0.5"
              style={{ color: BRAND.green }}
            />
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">
                What each ranch includes
              </h4>
              <p className="text-sm text-gray-600">
                High-quality feed and pasture, water points, veterinary
                clinics, livestock markets, schools for children, healthcare
                facilities, and electricity — designed as complete settlements
                for pastoralist households, not just grazing land.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// NEWS
// ============================================================

function NewsSection() {
  const news = [
    {
      date: "2026",
      title: "Ministry presents ₦17.2 billion 2026 budget proposal",
      excerpt:
        "The proposed budget prioritises ranching, breeding centres, veterinary services, and the Maigatari processing hub.",
    },
    {
      date: "2026",
      title: "Three ranches underway across the senatorial districts",
      excerpt:
        "Sankara, Kashamai, and Kukar Mekiya ranches are designed to accommodate 3,000 households each with full support infrastructure.",
    },
    {
      date: "2026",
      title: "Women and youth livestock empowerment programme",
      excerpt:
        "Bullocks, heifers, and goats distributed to women and youth beneficiaries as part of the state's livestock empowerment drive.",
    },
  ];

  return (
    <section
      id="news"
      className="py-16 md:py-24"
      style={{ backgroundColor: BRAND.greyLight }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Latest news and updates
          </h2>
          <p className="text-lg text-gray-600">
            Announcements, press releases, and programme updates from the
            ministry.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.map((n, i) => (
            <article
              key={i}
              className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider mb-4"
                style={{
                  backgroundColor: BRAND.greenLight,
                  color: BRAND.greenDark,
                }}
              >
                <Megaphone className="h-3 w-3" />
                {n.date}
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2 leading-snug">
                {n.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {n.excerpt}
              </p>
            </article>
          ))}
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
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <BrandMark size={36} />
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold text-white">
                  Jigawa State
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  Ministry of Livestock Development
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building a modern livestock economy for Jigawa State — through
              ranching, breeding, veterinary services, and the development of
              the livestock value chain.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Ministry</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#mandate" className="hover:text-white">
                  Mandate
                </Link>
              </li>
              <li>
                <Link href="#jilma" className="hover:text-white">
                  JILMA
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white">
                  Programmes & services
                </Link>
              </li>
              <li>
                <Link href="#ranches" className="hover:text-white">
                  Ranches
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={JILMA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white inline-flex items-center gap-1"
                >
                  Open JILMA
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white">
                  Veterinary clinics
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white">
                  Maigatari market
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-white">
                  Contact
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
                <span className="text-gray-400">{APP_ADDRESS}</span>
              </li>
              {/* <li className="flex items-center gap-2">
                <Phone
                  className="h-4 w-4 shrink-0"
                  style={{ color: BRAND.greenTint }}
                />
                <a
                  href={`tel:${APP_PHONE.replace(/\s/g, "")}`}
                  className="text-gray-400 hover:text-white"
                >
                  {APP_PHONE}
                </a>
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
              </li> */}
            </ul>
          </div>
        </div>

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
            <Link href="" className="text-gray-400 hover:text-white">
              Terms
            </Link>
            <Link href="" className="text-gray-400 hover:text-white">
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

export default function MinistryLandingPage() {
  return (
    <>
      <GovernmentBanner />
      <Header />
      <main className="min-h-screen">
        <HeroSection />
        <MandateSection />
        <ServicesSection />
        {/* <RanchesSection /> */}
         <JilmaSection />
        {/* <NewsSection /> */}
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}