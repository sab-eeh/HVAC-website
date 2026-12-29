import { Link } from "@tanstack/react-router";
import { AlertTriangle, Check, ChevronDown, Wrench } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import ServiceCard from "../components/ServiceCard";
import { Reveal, RevealGroup, RevealItem } from "../components/Reveal";
import { siteConfig } from "../data/siteConfig";
import { getCategory, getService, getServicesByCategory } from "../data/services";
import { towns } from "../data/towns";

export function ServiceDetailPage({ categorySlug, slug }) {
  const category = getCategory(categorySlug);
  const service = getService(categorySlug, slug);
  const related = getServicesByCategory(categorySlug)
    .filter((s) => s.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={category.title}
        title={service.h1 ?? service.title}
        text={service.short}
        image={service.image}
        imageAlt={service.title}
        crumbs={[
          { label: "Home", to: "/" },
          { label: category.title, to: `/${category.slug}` },
          { label: service.title },
        ]}
      />

      <section className="container-x py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Service Overview"
              title={`What our ${service.keyword ?? "service"} service covers`}
              text={service.description}
            />
            {service.slug === "air-conditioners" && (
              <LocalContent
                heading="AC Repair in Pingree Grove & Nearby Areas"
                paragraphs={[
                  "Northern Illinois summers bring hot, humid stretches when an air conditioner works its hardest, and that is when most breakdowns happen. Advance Thermo Care repairs central air conditioning for homeowners in Pingree Grove, Huntley, Hampshire, Gilberts and Elgin.",
                  "The calls we see most often are failed capacitors and contactors, refrigerant leaks, frozen evaporator coils and clogged condensate drains. We find the cause instead of just adding refrigerant, so the same problem doesn't come back a week later.",
                ]}
                sections={[
                  {
                    title: "AC tune-ups",
                    text: "Spring is the best time for air conditioning maintenance, before the first heat wave. We clean the coils, check the refrigerant charge and electrical parts, clear the drain line and test airflow so your system runs efficiently all summer.",
                  },
                  {
                    title: "Repair or replace?",
                    text: "When an older system needs a major repair, such as a compressor, we explain the cost of repairing it against replacing it. If replacement makes more sense, we size the new system with a proper load calculation.",
                  },
                ]}
              />
            )}
            {service.slug === "furnaces" && (
              <LocalContent
                heading="Furnace & Heating Repair in Pingree Grove, IL"
                paragraphs={[
                  "Pingree Grove winters regularly drop below zero, so a furnace that quits in January is more than an inconvenience. Advance Thermo Care repairs gas, electric and high-efficiency furnaces for homeowners in Pingree Grove, Hampshire, Gilberts, Huntley and Elgin, and we are based right here in Pingree Grove.",
                  "Many Pingree Grove homes were built in the last twenty years, and their original furnaces are now at the age where igniters, flame sensors, inducer motors and control boards start to fail. These are usually quick repairs once they are diagnosed correctly. We test the whole system and explain what we found and what the repair involves before any work starts.",
                  "When your house won't warm up, the cause is not always the furnace itself. Our heating repair visits also check the thermostat, the gas supply, the venting and the ductwork, so you get one diagnosis for the whole heating system instead of guesswork.",
                ]}
                sections={[
                  {
                    title: "Furnace tune-ups",
                    text: "A yearly tune-up in early fall catches worn parts before the first cold night. We clean and test the burners, flame sensor and blower, check airflow and safety controls, and make sure the furnace is running efficiently.",
                  },
                  {
                    title: "Repair or replace?",
                    text: "If your furnace is more than about 15 years old and the repair costs more than roughly a third of a new system, replacement often makes more sense. We give you both numbers so you can decide, and we install high-efficiency furnaces when replacement is the better choice.",
                  },
                  {
                    title: "Furnace replacement in Pingree Grove",
                    text: "When a new furnace is the right call, we size it to your home with a proper load calculation instead of simply matching the old unit, since an oversized furnace short-cycles and wears out sooner. We remove the old furnace, install and test the new one, and show you how to keep it running well.",
                  },
                ]}
              />
            )}
            {service.slug === "thermostats" && (
              <LocalContent
                heading="Thermostat Installation in Elgin, Pingree Grove & Nearby Areas"
                paragraphs={[
                  "A new thermostat only saves energy if it is wired and set up for the system it controls. Advance Thermo Care installs and repairs thermostats for homeowners in Elgin, Pingree Grove, Huntley, Hampshire, Gilberts and St. Charles.",
                  "Most of the problems we fix come from do-it-yourself installs: a missing C-wire that makes a smart thermostat go blank, a heat pump set up like a furnace, or a two-stage system running on one stage. We check your equipment first and confirm the thermostat is compatible before we install it.",
                ]}
                sections={[
                  {
                    title: "Smart thermostat installation",
                    text: "We install and set up smart and Wi-Fi thermostats from popular brands such as Google Nest, ecobee and Honeywell. We add a C-wire or adapter when one is needed, connect the thermostat to your Wi-Fi and app, and set a schedule that fits your routine.",
                  },
                  {
                    title: "Thermostat repair",
                    text: "If your thermostat is blank, reading the wrong temperature or not turning the heat or air conditioning on, we test the thermostat, the wiring and the equipment to find the real cause. Sometimes the thermostat is fine and the problem is in the furnace or air conditioner, and we can repair that too.",
                  },
                ]}
              />
            )}
            {service.slug === "heat-pumps-ductwork" && (
              <div className="mt-10">
                <h2 className="text-2xl font-bold text-[#1D1A17] sm:text-3xl">
                  Heat Pump Repair Services
                </h2>

                <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
                  Advance Thermo Care provides professional heat pump repair and maintenance in
                  Pingree Grove, IL and surrounding areas. Our technicians diagnose heating and
                  cooling problems, airflow issues, ice buildup, reversing valve problems, defrost
                  system issues, and auxiliary heat concerns to help restore reliable system
                  performance.
                </p>
              </div>
            )}

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              <Reveal>
                <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                  <AlertTriangle className="h-4.5 w-4.5 text-primary" aria-hidden="true" />{" "}
                  {`Common ${(service.keyword ?? "").replace(/ (installation and )?repair$/, "") || "service"} problems`}
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.commonProblems.map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.08}>
                <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                  <Wrench className="h-4.5 w-4.5 text-primary" aria-hidden="true" /> Our Solutions
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.solutions.map((s) => (
                    <li
                      key={s}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="mt-14">
              <h3 className="font-display text-lg font-bold">Benefits</h3>
              <RevealGroup className="mt-5 grid gap-4 sm:grid-cols-2">
                {service.benefits.map((b) => (
                  <RevealItem
                    key={b}
                    className="rounded-xl border border-border bg-card p-5 text-sm font-medium shadow-soft"
                  >
                    {b}
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>

            <div className="mt-14">
              <h3 className="font-display text-lg font-bold">How We Work</h3>
              <ol className="mt-5 space-y-4 border-l border-border pl-6">
                {siteConfig.process.map((step) => (
                  <li key={step.step} className="relative">
                    <span className="absolute -left-[1.9rem] flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[0.6rem] font-bold text-primary-foreground">
                      {step.step}
                    </span>
                    <p className="font-display text-sm font-bold">{step.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-14">
              <h3 className="font-display text-lg font-bold">Frequently Asked Questions</h3>
              <div className="mt-5 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                {service.faqs.map((f) => (
                  <Faq key={f.q} {...f} />
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
              <p className="eyebrow">More {service.categoryTitle} services</p>
              <ul className="mt-4 space-y-1">
                {getServicesByCategory(categorySlug).map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/${category.slug}/$slug`}
                      params={{ slug: s.slug }}
                      className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary ${
                        s.slug === slug ? "bg-secondary text-primary" : "text-foreground/85"
                      }`}
                      aria-current={s.slug === slug ? "page" : undefined}
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-lg bg-ink p-5 text-ink-foreground">
                <p className="font-display text-sm font-bold">{siteConfig.availability}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink-foreground/70">
                  Speak with a technician now.
                </p>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-4 block rounded-md bg-primary px-4 py-2.5 text-center text-sm font-bold text-primary-foreground"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <AreasServed keyword={service.keyword} />

      {related.length ? (
        <section className="bg-surface py-20 lg:py-24">
          <div className="container-x">
            <SectionHeading
              eyebrow="Related Services"
              title={`Other ${service.categoryTitle.toLowerCase()} services`}
            />
            <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <ServiceCard
                  key={s.slug}
                  title={s.title.replace(/ in Pingree Grove.*$/, "")}
                  description={s.card ?? s.short}
                  image={s.image}
                  to={`/${category.slug}/$slug`}
                  params={{ slug: s.slug }}
                  cta="View Service"
                />
              ))}
            </RevealGroup>
          </div>
        </section>
      ) : null}

      <CTASection
        title={`Schedule ${service.keyword ?? "service"} in Pingree Grove, IL`}
        text="Request an appointment online or call during business hours to discuss your service needs."
      />
    </>
  );
}

function LocalContent({ heading, paragraphs, sections }) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-[#1D1A17] sm:text-3xl">{heading}</h2>
      {paragraphs.map((p) => (
        <p key={p.slice(0, 40)} className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
          {p}
        </p>
      ))}
      {sections.map((sec) => (
        <div key={sec.title} className="mt-8">
          <h3 className="text-xl font-bold text-[#1D1A17]">{sec.title}</h3>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{sec.text}</p>
        </div>
      ))}
    </div>
  );
}

// Links from every service page to the town pages, so visitors and Google can
// move between a service and the towns where it is offered.
function AreasServed({ keyword }) {
  const name = keyword ? keyword.charAt(0).toUpperCase() + keyword.slice(1) : "Service";
  return (
    <section className="container-x pb-20 lg:pb-24">
      <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
        <p className="eyebrow">Areas we serve</p>
        <h2 className="mt-2 font-display text-2xl font-bold">
          {name} in Pingree Grove and nearby towns
        </h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            to="/service-areas"
            className="rounded-full border border-primary/40 bg-white px-4 py-2 text-sm font-semibold text-primary transition hover:border-primary"
          >
            Pingree Grove, IL
          </Link>
          {towns.map((t) => (
            <Link
              key={t.slug}
              to="/service-areas/$town"
              params={{ town: t.slug }}
              className="rounded-full border border-primary/40 bg-white px-4 py-2 text-sm font-semibold text-primary transition hover:border-primary"
            >
              {t.name}, {t.state}
            </Link>
          ))}
          <Link
            to="/service-areas"
            className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground hover:text-primary"
          >
            All service areas →
          </Link>
        </div>
      </div>
    </section>
  );
}

function Faq({ q, a }) {
  // <details> keeps the answer in the page HTML (good for Google and the FAQ
  // schema) while still opening and closing on click.
  return (
    <details className="group">
      <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold [&::-webkit-details-marker]:hidden">
        {q}
        <ChevronDown
          className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p>
    </details>
  );
}

export default ServiceDetailPage;
