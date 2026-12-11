import { Link } from "@tanstack/react-router";
import { Check, MapPin, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import { siteConfig } from "../data/siteConfig";
import { getTown, townLinkFor } from "../data/towns";
import condenserImg from "../assets/gallery-4.webp";
import thermostatImg from "../assets/thermostat.jpg";
import refrigerationImg from "../assets/refrigeration.jpg";
import furnaceImg from "../assets/gallery-7.webp";
import appliancesImg from "../assets/appliances.jpg";

export const townImages = {
  "hampshire-il": { src: condenserImg, alt: "Carrier air conditioner condenser installed outside a home" },
  "huntley-il": { src: thermostatImg, alt: "Wall thermostat being set up after HVAC service" },
  "elgin-il": { src: refrigerationImg, alt: "Commercial refrigeration equipment being serviced" },
  "gilberts-il": { src: furnaceImg, alt: "High-efficiency gas furnace installed in a basement" },
  "st-charles-il": { src: appliancesImg, alt: "Kitchen with premium built-in appliances" },
};

const serviceLinks = [
  { label: "Furnace Repair", to: "/hvac/$slug", params: { slug: "furnaces" } },
  { label: "AC Repair", to: "/hvac/$slug", params: { slug: "air-conditioners" } },
  { label: "Heat Pumps & Ductwork", to: "/hvac/$slug", params: { slug: "heat-pumps-ductwork" } },
  { label: "Thermostats", to: "/hvac/$slug", params: { slug: "thermostats" } },
  { label: "Walk-In Coolers", to: "/refrigeration/$slug", params: { slug: "walk-in-coolers" } },
  { label: "Commercial Refrigeration", to: "/refrigeration" },
  { label: "Sub-Zero Repair", to: "/high-end-appliances/$slug", params: { slug: "sub-zero" } },
  { label: "High-End Appliances", to: "/high-end-appliances" },
];

export function TownPage({ slug }) {
  const town = getTown(slug);
  const image = townImages[slug];
  const nearby = town.nearby.map(townLinkFor).filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow={`Serving ${town.name}, ${town.state}`}
        title={town.heading}
        text={town.intro}
        image={image?.src}
        imageAlt={image?.alt}
        showActions
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Service Areas", to: "/service-areas" },
          { label: `${town.name}, ${town.state}` },
        ]}
      />

      <section className="container-x py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Local Service"
              title={`Heating, cooling & appliance service in ${town.name}`}
            />
            {town.body.map((p) => (
              <p key={p.slice(0, 40)} className="mt-5 text-base leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}

            <h2 className="mt-12 font-display text-2xl font-bold">
              What we fix most often in {town.name}
            </h2>
            <ul className="mt-5 space-y-3">
              {town.localFocus.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold">
              Services available in {town.name}
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {serviceLinks.map((s) => (
                <Link
                  key={s.label}
                  to={s.to}
                  params={s.params}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                >
                  {s.label}
                </Link>
              ))}
            </div>

            <h2 className="mt-12 font-display text-2xl font-bold">
              {town.name} HVAC & appliance repair FAQs
            </h2>
            <div className="mt-5 divide-y divide-border rounded-xl border border-border bg-card">
              {town.faqs.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-primary transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
              <p className="eyebrow">Service details</p>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold">Area</dt>
                  <dd className="text-muted-foreground">
                    {town.name}, {town.state} ({town.county})
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">ZIP codes</dt>
                  <dd className="text-muted-foreground">{town.zips.join(", ")}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Based in</dt>
                  <dd className="text-muted-foreground">{siteConfig.address}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Hours</dt>
                  <dd className="text-muted-foreground">
                    Mon–Fri {siteConfig.hours[0].time}, Sat {siteConfig.hours[5].time}
                  </dd>
                </div>
              </dl>
              <a
                href={siteConfig.phoneHref}
                className="mt-6 flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {siteConfig.phone}
              </a>
            </div>

            <div className="mt-6 rounded-xl border border-border bg-card p-6">
              <p className="eyebrow">Nearby areas we serve</p>
              <ul className="mt-4 space-y-1">
                {nearby.map((n) => (
                  <li key={n.label}>
                    <Link
                      to={n.to}
                      params={n.params}
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-primary"
                    >
                      <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                      {n.label}, IL
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/service-areas"
                    className="block rounded-md px-3 py-2 text-sm font-semibold text-primary hover:bg-secondary"
                  >
                    See all service areas →
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CTASection
        title={`Need service in ${town.name}?`}
        text={`Call ${siteConfig.phone} during business hours or request an appointment online. We'll confirm a time that works for your ${town.name} home or business.`}
      />
    </>
  );
}

export default TownPage;
