import { Icons } from "@/components/icons";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeIcon, ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipArrow, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SITE } from "@/data/resume";
import { HomeIcon } from "lucide-react";

const focusRing =
  "rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function DockItem({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: (icon: React.ReactNode) => React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {children(
          <DockIcon className="rounded-3xl size-full bg-background p-0 text-muted-foreground hover:text-foreground hover:bg-muted backdrop-blur-3xl border border-border transition-colors">
            {icon}
          </DockIcon>,
        )}
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={8} className="rounded-xl px-4 py-2 text-sm">
        <p>{label}</p>
        <TooltipArrow />
      </TooltipContent>
    </Tooltip>
  );
}

function DockDivider() {
  return <Separator orientation="vertical" className="h-2/3 m-auto w-px bg-border" />;
}

const social = [
  { label: "LinkedIn", href: SITE.linkedin, Icon: Icons.linkedin },
  { label: "GitHub", href: SITE.github, Icon: Icons.github },
];

export default function Navbar() {
  return (
    <nav aria-label="Main" className="pointer-events-none fixed inset-x-0 bottom-4 z-30">
      <Dock className="z-50 pointer-events-auto relative h-14 p-2 w-fit mx-auto flex gap-2 border bg-card/90 backdrop-blur-3xl shadow-[0_0_10px_3px] shadow-primary/5">
        <DockItem label="Home" icon={<HomeIcon aria-hidden="true" className="size-full" />}>
          {(icon) => (
            // A plain link: Next's Link doesn't scroll again once the URL already ends in #hero.
            // eslint-disable-next-line @next/next/no-html-link-for-pages
            <a href="/#hero" aria-label="Home" className={focusRing}>
              {icon}
            </a>
          )}
        </DockItem>
        <DockDivider />
        {social.map(({ label, href, Icon }) => (
          <DockItem key={label} label={label} icon={<Icon aria-hidden="true" className="size-full" />}>
            {(icon) => (
              <a
                href={href}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label={label}
                className={focusRing}
              >
                {icon}
              </a>
            )}
          </DockItem>
        ))}
        <DockDivider />
        <DockItem label="Theme" icon={<ModeIcon />}>
          {(icon) => <ModeToggle className={focusRing}>{icon}</ModeToggle>}
        </DockItem>
      </Dock>
    </nav>
  );
}
