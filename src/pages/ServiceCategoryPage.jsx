import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import WhyChooseUs from "../components/WhyChooseUs";
import CTASection from "../components/CTASection";
import Stats from "../components/Stats";
import { RevealGroup } from "../components/Reveal";
import { getCategory, getServicesByCategory } from "../data/services";

export function ServiceCategoryPage({ categorySlug }) {
  const category = getCategory(categorySlug);
  const items = getServicesByCategory(categorySlug);

  return (
    <>
      <PageHero
        eyebrow={category.title}
        title={category.heading}
        text={category.short}
        image={category.image}
        imageAlt={`${category.title} service`}
        showActions={categorySlug === "hvac"}
        crumbs={[{ label: "Home", to: "/" }, { label: category.title }]}
      />

      <section className="container-x py-20 lg:py-28">
        <SectionHeading
          eyebrow="Overview"
          title={`${category.label ?? category.title} service, done to specification`}
          text={category.description}
        />
        {categorySlug === "hvac" && (
          <p className="mt-6 max-w-3xl text-sm leading-6 text-muted-foreground">
            Looking for{" "}
            <a
              href="/hvac/air-conditioners"
              className="font-semibold text-primary underline underline-offset-4"
            >
              AC repair in Pingree Grove, IL
            </a>
            ? Advance Thermo Care provides professional air conditioning repair and maintenance for
            local homes.
          </p>
        )}

        {categorySlug === "hvac" && (
          <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">
            Looking for{" "}
            <a
              href="/hvac/furnaces"
              className="font-semibold text-primary underline underline-offset-4"
            >
              furnace repair in Pingree Grove, IL
            </a>
            ? Advance Thermo Care provides professional furnace repair, maintenance, and heating
            service for local homes.
          </p>
        )}

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <ServiceCard
              key={s.slug}
              title={s.title}
              description={s.card ?? s.short}
              image={s.image}
              items={s.benefits.slice(0, 3)}
              to={`/${category.slug}/$slug`}
              params={{ slug: s.slug }}
              cta="View Service"
            />
          ))}
        </RevealGroup>
      </section>

      <Stats />
      <WhyChooseUs image={category.image} imageAlt={`${category.title} technician at work`} />
      <CTASection
        title={`Need ${category.label === "HVAC" ? "HVAC" : (category.label ?? category.title).toLowerCase()} service today?`}
        text="Call for immediate dispatch or request an appointment online — we'll confirm your window quickly."
      />
    </>
  );
}

export default ServiceCategoryPage;
