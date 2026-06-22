"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { navItems } from "./site-data";

function TransitionLink({
  children,
  className,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
}) {
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const isModifiedClick = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    const isHashOnly = href.startsWith("#");
    const isExternal = href.startsWith("http");

    if (isModifiedClick || isHashOnly || isExternal) {
      return;
    }

    event.preventDefault();

    const overlay = document.createElement("div");
    overlay.className = "route-transition-overlay";
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      overlay.classList.add("route-transition-overlay--visible");
    });

    window.setTimeout(() => {
      router.push(href);
    }, 750);

    window.setTimeout(() => {
      overlay.classList.remove("route-transition-overlay--visible");
    }, 800);

    window.setTimeout(() => {
      overlay.remove();
    }, 1550);
  }

  return (
    <Link className={className} href={href} onClick={handleClick}>
      {children}
    </Link>
  );
}

export function SiteHeader() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - previousScrollY;

      if (currentScrollY < 40) {
        setIsHidden(false);
      } else if (scrollDifference > 8) {
        setIsHidden(true);
      } else if (scrollDifference < -8) {
        setIsHidden(false);
      }

      previousScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`site-header${isHidden ? " site-header--hidden" : ""}`}>
      <TransitionLink className="brand" href="/">
        <img src="/images/logo.png" alt="" />
        <span>
          <small>関口海苔店</small>
        </span>
      </TransitionLink>
      <nav aria-label="Primary navigation">
        {navItems.map((item) => (
          <TransitionLink href={item.href} key={item.href}>
            {item.label}
          </TransitionLink>
        ))}
      </nav>
      <div className="header-actions">
        <a className="retail-link" href="https://sekiguchinori.shop-pro.jp/" rel="noreferrer" target="_blank">
          Retail / Online Store
        </a>
        <TransitionLink className="inquiry-link" href="/contact">
          Business Inquiry
        </TransitionLink>
      </div>
    </header>
  );
}

export function Button({
  children,
  href = "/contact",
  variant = "primary",
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <TransitionLink className={`button button--${variant}`} href={href}>
      <span className="button__label">{children}</span>
      <ArrowRight aria-hidden="true" size={18} />
    </TransitionLink>
  );
}

export function PageHero({
  eyebrow,
  title,
  copy,
  image = "/images/company-bg.jpg",
}: {
  eyebrow: string;
  title: string;
  copy: string;
  image?: string;
}) {
  return (
    <section className="subpage-hero">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-copy">{copy}</p>
      </div>
      <img src={image} alt="" />
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="contact-cta" id="contact">
      <h2>Looking for a reliable nori supplier?</h2>
      <p>
        Whether you are reviewing your current product lineup, looking for foodservice nori, planning a gift product,
        or considering private label products, please contact us to discuss your needs.
      </p>
      <div className="hero-actions">
        <Button href="/contact">Contact Us for Wholesale</Button>
        <Button href="/contact" variant="secondary">
          Private Label / OEM
        </Button>
      </div>
    </section>
  );
}
