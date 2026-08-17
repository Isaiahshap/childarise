import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Child Arise partners with schools to support students impacted by parental incarceration through student groups, caregiver connection, school collaboration, and coordinated access to essential resources.",
  keywords: [
    "about child arise tennessee",
    "mission",
    "access acceptance advocacy",
    "family support organization",
    "nonprofit nashville",
    "parental incarceration support",
    "school partnership",
    "student support"
  ],
  openGraph: {
    title: "About Child Arise Tennessee | Supporting Families",
    description: "Child Arise partners with schools to support students impacted by parental incarceration. Access. Acceptance. Advocacy.",
    url: "/about",
    images: [
      {
        url: "/images/about-og.jpg",
        width: 1200,
        height: 630,
        alt: "Child Arise Tennessee About Us",
      },
    ],
  },
  twitter: {
    title: "About Child Arise Tennessee | Supporting Families",
    description: "Child Arise partners with schools to support students impacted by parental incarceration. Access. Acceptance. Advocacy.",
    images: ["/images/about-twitter.jpg"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
} 