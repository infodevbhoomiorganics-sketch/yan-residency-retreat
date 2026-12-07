import { createFileRoute } from "@tanstack/react-router";
import { YanResidencySite } from "@/components/yan-residency-site";

export const Route = createFileRoute("/")({
  component: YanResidencySite,
  head: () => ({
    meta: [
      { title: "YAN Residency Bhimtal | Boutique Cottages & Nature Retreat in Uttarakhand" },
      {
        name: "description",
        content:
          "Discover YAN Residency Bhimtal, a peaceful boutique hotel and cottage retreat near Naukuchiatal. Enjoy garden views, wooden cottages, A-Frame stays, a swimming pool, and easy access to Bhimtal Lake.",
      },
      {
        property: "og:title",
        content: "YAN Residency Bhimtal | Boutique Cottages & Nature Retreat in Uttarakhand",
      },
      {
        property: "og:description",
        content:
          "Discover a peaceful boutique hotel and cottage retreat near Naukuchiatal, surrounded by the natural beauty of Bhimtal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "YAN Residency Bhimtal | Boutique Cottages & Nature Retreat in Uttarakhand",
      },
      {
        name: "twitter:description",
        content:
          "A peaceful boutique hotel and cottage retreat near Naukuchiatal, in the green surroundings of Bhimtal.",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Hotel", "LocalBusiness"],
          name: "YAN Residency Bhimtal – Nainital",
          description:
            "A 3-star boutique hotel and cottage property in the peaceful surroundings of Siloti Pandey near Naukuchiatal, Bhimtal.",
          telephone: "+91 88268 24333",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Patti Purvi 6 Khatas, Nakuchiyatal, Siloti Pandey",
            addressLocality: "Bhimtal",
            addressRegion: "Uttarakhand",
            postalCode: "263136",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 29.333692151793027,
            longitude: 79.57485721078407,
          },
          starRating: { "@type": "Rating", ratingValue: "3" },
        }),
      },
    ],
  }),
});
