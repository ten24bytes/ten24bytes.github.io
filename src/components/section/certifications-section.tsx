import { CERTIFICATES } from "@/data/resume";
import { Award } from "lucide-react";

export default function CertificationsSection() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {CERTIFICATES.map((certificate) => (
        <li
          key={certificate.name}
          className="flex items-start gap-3 rounded-xl border p-4 ring-2 ring-border/20 first:sm:col-span-2"
        >
          <Award aria-hidden="true" className="size-4 mt-0.5 flex-none text-muted-foreground" />
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium leading-snug">{certificate.name}</span>
            <span className="text-xs text-muted-foreground">{certificate.issuer}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
