import { Icons } from "@/components/icons";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute inset-x-0 top-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Get in Touch</h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          LinkedIn is the best place to reach me. I&apos;m always happy to talk about GenAI, digital
          transformation and everything in between.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a href={SITE.linkedin} target="_blank" rel="me noopener noreferrer" className={buttonVariants()}>
            <Icons.linkedin aria-hidden="true" className="size-4" />
            Connect on LinkedIn
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="me noopener noreferrer"
            className={buttonVariants({ variant: "outline" })}
          >
            <Icons.github aria-hidden="true" className="size-4" />
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
