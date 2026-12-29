/* eslint-disable @next/next/no-img-element */
import { ExperienceText } from "@/components/experience-text";
import BlurFade from "@/components/magicui/blur-fade";
import { Monogram } from "@/components/monogram";
import CertificationsSection from "@/components/section/certifications-section";
import ContactSection from "@/components/section/contact-section";
import WorkSection from "@/components/section/work-section";
import { EDUCATION, SITE, SKILLS, SUMMARY } from "@/data/resume";

const STEP = 0.04;
const BUILT_AT = new Date().toISOString();

function Section({
  id,
  title,
  order,
  children,
}: {
  id: string;
  title: string;
  order: number;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex flex-col gap-y-6 scroll-mt-12">
      <BlurFade delay={STEP * order}>
        <h2 id={`${id}-title`} className="text-xl font-bold">
          {title}
        </h2>
      </BlurFade>
      <BlurFade delay={STEP * (order + 1)}>{children}</BlurFade>
    </section>
  );
}

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section
        id="hero"
        className="scroll-mt-24 gap-x-6 gap-y-6 flex flex-col md:flex-row justify-between"
      >
        <BlurFade delay={STEP} className="gap-2 flex flex-col order-2 md:order-1">
          <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl">
            Hi, I&apos;m {SITE.firstName}
          </h1>
          <p className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl text-pretty">
            <ExperienceText text={SITE.tagline} builtAt={BUILT_AT} />
          </p>
        </BlurFade>
        <BlurFade delay={STEP} className="order-1 md:order-2 flex-none">
          <img
            src={SITE.avatar}
            alt={SITE.name}
            width={128}
            height={128}
            fetchPriority="high"
            className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted object-cover"
          />
        </BlurFade>
      </section>

      <Section id="about" title="About" order={3}>
        <p className="leading-relaxed text-muted-foreground text-pretty">
          <ExperienceText text={SUMMARY} builtAt={BUILT_AT} />
        </p>
      </Section>

      <Section id="work" title="Work Experience" order={5}>
        <WorkSection />
      </Section>

      <Section id="skills" title="Skills" order={7}>
        <dl className="flex flex-col gap-5">
          {SKILLS.map((group) => (
            <div key={group.name} className="flex flex-col gap-2">
              <dt className="text-sm text-muted-foreground">{group.name}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.keywords.map((skill) => (
                    <li
                      key={skill}
                      className="border bg-background ring-2 ring-border/20 rounded-xl min-h-8 px-4 flex items-center text-sm font-medium"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="certifications" title="Certifications" order={9}>
        <CertificationsSection />
      </Section>

      <Section id="education" title="Education" order={11}>
        <ul className="flex flex-col gap-6">
          {EDUCATION.map((entry) => (
            <li key={entry.school} className="flex items-start gap-x-3">
              <Monogram name={entry.school} />
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-semibold leading-tight">{entry.school}</h3>
                  <span className="text-xs tabular-nums text-muted-foreground flex-none">
                    {entry.years}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{entry.degree}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <section id="contact" className="scroll-mt-12">
        <BlurFade delay={STEP * 13}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
