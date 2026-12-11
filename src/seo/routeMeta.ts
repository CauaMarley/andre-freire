// Per-page SEO data: title, description and canonical path.
// Used in the browser (RouteMeta component) and at build time (scripts/prerender.mjs)
// so Google and AI search tools see the right title and text on every page.

export const SITE_URL = "https://www.carlsongracietucson.com";
export const SITE_NAME = "Carlson Gracie Tucson";

export type RouteMetaInfo = {
  title: string;
  description: string;
  /** Set to false for pages that should not appear in search (e.g. thank-you page). */
  index?: boolean;
  /** Canonical path when two routes show the same page. */
  canonical?: string;
};

const DEFAULT_DESCRIPTION =
  "Carlson Gracie Tucson offers Brazilian Jiu-Jitsu for kids, teens and adults, women-only classes and self defense in Tucson, AZ. Book your free trial class today!";

export const ROUTE_META: Record<string, RouteMetaInfo> = {
  "/": {
    title: "Carlson Gracie Tucson | BJJ, Martial Arts & Self Defense in Tucson, AZ",
    description: DEFAULT_DESCRIPTION,
  },
  "/programs": {
    title: "BJJ Programs for Kids, Teens & Adults | Carlson Gracie Tucson",
    description:
      "Explore our Brazilian Jiu-Jitsu programs in Tucson: Kids BJJ, Adults & Teens, Women Only, Executive Class and Competition team. All levels welcome.",
  },
  "/schedule": {
    title: "Class Schedule | Carlson Gracie Tucson BJJ",
    description:
      "Weekly Brazilian Jiu-Jitsu class schedule at Carlson Gracie Tucson: morning, noon and evening classes for kids, teens and adults. Try a free class.",
  },
  "/kids-jiu-jitsu": {
    title: "Kids Jiu-Jitsu in Tucson (Ages 3-13) | Carlson Gracie Tucson",
    description:
      "Kids Brazilian Jiu-Jitsu in Tucson for ages 3 to 13. Builds confidence, discipline and anti-bullying skills in a safe, family-friendly academy.",
  },
  "/adult-e-teens-jiu-jitsu": {
    title: "Adults & Teens Jiu-Jitsu in Tucson | Carlson Gracie Tucson",
    description:
      "Brazilian Jiu-Jitsu classes for adults and teens in Tucson, Gi and No Gi, from fundamentals to advanced. Get fit, learn self defense, start with a free class.",
  },
  "/competition-jiu-jitsu": {
    title: "Competition Jiu-Jitsu Team | Carlson Gracie Tucson",
    description:
      "Train with the Carlson Gracie Tucson competition team. Advanced Brazilian Jiu-Jitsu training for adults and teens who want to compete.",
  },
  "/womens-only": {
    title: "Women's Only Jiu-Jitsu & Self Defense in Tucson | Carlson Gracie Tucson",
    description:
      "Women-only Brazilian Jiu-Jitsu classes in Tucson. Learn real self defense and build confidence in a supportive, women-only class.",
  },
  "/executiveclass": {
    title: "Executive Jiu-Jitsu Class in Tucson | Carlson Gracie Tucson",
    description:
      "Executive Class: our 40+ Brazilian Jiu-Jitsu program in Tucson for adults who want to stay active, build confidence and improve their health.",
  },
  "/andre": {
    title: "Professor André Freire | Carlson Gracie Tucson",
    description:
      "Meet Professor André Freire of Carlson Gracie Tucson, the official Carlson Gracie Brazilian Jiu-Jitsu academy in Tucson, AZ.",
  },
  "/coach-dan-modrzejewski": {
    title: "Professor Dan Modrzejewski | Carlson Gracie Tucson",
    description:
      "Meet Professor Dan Modrzejewski, coach of the Fundamental and Executive classes at Carlson Gracie Tucson.",
  },
  "/nathan-wright": {
    title: "Coach Nathan Wright | Carlson Gracie Tucson",
    description: "Meet Coach Nathan Wright, Brazilian Jiu-Jitsu instructor at Carlson Gracie Tucson.",
  },
  "/emery-fesler": {
    title: "Coach Emery Fesler | Carlson Gracie Tucson",
    description: "Meet Coach Emery Fesler, Brazilian Jiu-Jitsu instructor at Carlson Gracie Tucson.",
  },
  "/contact": {
    title: "Contact & Free Trial Class | Carlson Gracie Tucson",
    description:
      "Contact Carlson Gracie Tucson at 8822 E Broadway Blvd, Tucson, AZ 85710. Call 520-849-5246 or book your free trial Jiu-Jitsu class online.",
  },
  "/free-trial": {
    title: "Book a Free Trial Class | Carlson Gracie Tucson",
    description:
      "Book your free trial Brazilian Jiu-Jitsu class at Carlson Gracie Tucson. Kids, teens and adults welcome, no experience needed.",
    canonical: "/contact",
  },
  "/our-school": {
    title: "Our School | Carlson Gracie Tucson BJJ Academy",
    description:
      "Official Carlson Gracie academy in East Tucson. Clean, family-friendly Brazilian Jiu-Jitsu school with experienced instructors.",
  },
  "/instructors": {
    title: "Our Instructors | Carlson Gracie Tucson",
    description:
      "Meet the Brazilian Jiu-Jitsu instructors at Carlson Gracie Tucson, led by Professor André Freire.",
  },
  "/special-offers": {
    title: "Special Offers & Free Trial | Carlson Gracie Tucson",
    description:
      "Current special offers at Carlson Gracie Tucson: free trial class and promotions for kids, women and military families.",
  },
  "/blogs": {
    title: "Jiu-Jitsu Blog | Carlson Gracie Tucson",
    description:
      "Tips and guides about Brazilian Jiu-Jitsu, self defense and fitness in Tucson from Carlson Gracie Tucson.",
  },
  "/self-defense-classes-tucson-jiu-jitsu": {
    title: "Self-Defense Classes in Tucson: Master BJJ | Carlson Gracie Tucson",
    description:
      "Learn practical self defense in Tucson with Brazilian Jiu-Jitsu at Carlson Gracie Tucson. Classes for all ages and levels.",
  },
  "/bjj-adults-kids-tucson-fitness-defense": {
    title: "BJJ for All Ages in Tucson | Carlson Gracie Tucson",
    description:
      "Brazilian Jiu-Jitsu for adults and kids in Tucson: fitness, discipline and self defense at Carlson Gracie Tucson.",
  },
  "/jiu-jitsu-classes-all-ages-fitness-tucson": {
    title: "BJJ Classes for All Ages in Tucson | Carlson Gracie Tucson",
    description:
      "Jiu-Jitsu classes for all ages in Tucson. Get fit and learn self defense at Carlson Gracie Tucson.",
  },
  "/best-jiu-jitsu-tucson-fitness-self-defense": {
    title: "Best Jiu-Jitsu in Tucson for Fitness & Self Defense | Carlson Gracie Tucson",
    description:
      "Why Carlson Gracie Tucson is a top choice for Brazilian Jiu-Jitsu, fitness and self defense in Tucson, AZ.",
  },
  "/learn-brazilian-jiu-jitsu-tucson-all-levels": {
    title: "Learn Brazilian Jiu-Jitsu in Tucson, All Levels | Carlson Gracie Tucson",
    description:
      "Learn BJJ at Carlson Gracie Tucson. Beginner to advanced Brazilian Jiu-Jitsu classes for every skill level.",
  },
  "/carlson-gracie-tucson-self-defense-fitness": {
    title: "Self-Defense & Fitness Training | Carlson Gracie Tucson",
    description:
      "Self defense and fitness training with Brazilian Jiu-Jitsu at Carlson Gracie Tucson, Tucson, AZ.",
  },
  "/self-defense-tucson-jiu-jitsu": {
    title: "Self-Defense in Tucson: Carlson Gracie Jiu-Jitsu",
    description:
      "Real-world self defense in Tucson with Carlson Gracie Brazilian Jiu-Jitsu. Safe classes for kids, women and adults.",
  },
  "/start-jiu-jitsu-tucson-fitness-self-defense": {
    title: "Start Jiu-Jitsu in Tucson: Fitness & Self Defense | Carlson Gracie Tucson",
    description:
      "Thinking about starting Jiu-Jitsu in Tucson? See how Carlson Gracie Tucson helps beginners get fit and learn self defense.",
  },
  "/how-to-start-jiu-jitsu-in-tucson-a-complete-beginner-guide": {
    title: "How to Start Jiu-Jitsu in Tucson: Complete Beginner Guide",
    description:
      "A complete beginner guide to starting Brazilian Jiu-Jitsu in Tucson: what to expect, what to wear and how to book a free class.",
  },
  "/terms-of-service": {
    title: "Terms of Service | Carlson Gracie Tucson",
    description: "Terms of service for the Carlson Gracie Tucson website.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Carlson Gracie Tucson",
    description: "Privacy policy for the Carlson Gracie Tucson website.",
  },
  "/thankyou": {
    title: "Thank You | Carlson Gracie Tucson",
    description: "Thank you for contacting Carlson Gracie Tucson. We will get back to you soon.",
    index: false,
  },
};

export function getRouteMeta(pathname: string): RouteMetaInfo & { canonicalUrl: string } {
  const clean = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  const meta = ROUTE_META[clean] || ROUTE_META["/"];
  const canonicalPath = meta.canonical || (ROUTE_META[clean] ? clean : "/");
  return { ...meta, canonicalUrl: SITE_URL + (canonicalPath === "/" ? "/" : canonicalPath) };
}
