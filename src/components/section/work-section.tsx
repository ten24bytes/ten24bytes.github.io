"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Monogram } from "@/components/monogram";
import { COMPANIES } from "@/data/resume";
import { ChevronDown } from "lucide-react";

export default function WorkSection() {
  return (
    <Accordion type="multiple" className="w-full grid gap-6">
      {COMPANIES.map((company) => (
        <AccordionItem key={company.name} value={company.name} className="border-b-0">
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer rounded-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background">
            <span className="flex items-start gap-x-3 w-full text-left">
              <Monogram name={company.name} />
              <span className="flex-1 min-w-0 flex flex-col gap-1.5">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-base font-semibold leading-tight">
                    {company.name}
                    <ChevronDown
                      aria-hidden="true"
                      className="inline-block align-middle ml-1.5 size-3.5 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none"
                    />
                  </span>
                  <span className="text-xs tabular-nums text-muted-foreground font-normal flex-none">
                    {company.years}
                  </span>
                </span>
                {company.roles.map((role) => (
                  <span
                    key={role.title}
                    className="flex flex-wrap items-baseline gap-x-2 text-sm font-normal text-muted-foreground"
                  >
                    {role.title}
                    {company.roles.length > 1 && (
                      <span className="text-xs tabular-nums">
                        {role.start} – {role.end}
                      </span>
                    )}
                  </span>
                ))}
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-0 pt-4 ml-11 md:ml-13 flex flex-col gap-6 text-sm text-muted-foreground">
            {company.roles.map((role) => (
              <div key={role.title} className="flex flex-col gap-2">
                {company.roles.length > 1 ? (
                  <h4 className="font-medium text-foreground">{role.title}</h4>
                ) : (
                  <p className="text-xs tabular-nums">
                    {role.start} – {role.end} · {company.location}
                  </p>
                )}
                <p>{role.summary}</p>
                <ul className="list-disc pl-4 space-y-1.5 marker:text-muted-foreground/50">
                  {role.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
