export const site = {
  name: "Tony Fakiri",
  phone: "+1 (954) 591-4770",
  tel: "+19545914770",
  email: "tony@tonyfakiri.com",
  brokerage: "LoKation Real Estate",
  domain: "Tonyfakiri.com",
  whatsapp: "https://wa.me/19545914770?text=Hi%20Tony%2C%20I%27d%20like%20to%20book%20a%20call.",
};
export const nav = [
  { label: "Home", href: "/" },
  {
    label: "Listings",
    href: "/listings",
    children: [{ label: "All listings", href: "/listings" }, { label: "Luxury Home Collection", href: "/luxury-home-collection" }, { label: "Saved homes", href: "/saved" }],
  },
  { label: "New Developments", href: "/developments" },
  {
    label: "Neighborhoods",
    href: "/neighborhoods",
    children: ["Miami", "Miami Beach", "Aventura", "Sunny Isles Beach", "Weston", "Bay Harbor Islands", "Pompano Beach"].map(
      (n) => ({ label: n, href: `/neighborhoods/${n.toLowerCase().replace(/ /g, "-")}` })
    ),
  },
  {
    label: "Services",
    href: "/services",
    children: [{ label: "All services", href: "/services" }, { label: "Free home valuation", href: "/home-valuation" }, { label: "Financing", href: "/financing" }, { label: "International buyers", href: "/international-buyers" }, { label: "Market report", href: "/market" }, { label: "News & guides", href: "/news" }],
  },
  { label: "About", href: "/about" },
];
