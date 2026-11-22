import { cn } from "@/lib/utils";
import type { TemplateStyle } from "../types";
import styles from "./template-artwork.module.css";

const content: Record<TemplateStyle, { name: string; eyebrow: string; lines: [string, string]; caption: string }> = {
  studio: { name: "alex morgan.", eyebrow: "INDEPENDENT DESIGNER & CREATIVE THINKER", lines: ["Thoughtful design.", "Lasting impact."], caption: "Turning big ideas into considered experiences." },
  canvas: { name: "noah®", eyebrow: "A CREATIVE MIND, AN OPEN CANVAS", lines: ["A little different.", "By design."], caption: "Brand identities, digital experiences & a little magic." },
  devfolio: { name: "< alex.dev />", eyebrow: "CREATIVE DEVELOPER", lines: ["I build things", "for the web."], caption: "Thoughtful code. Delightful experiences." },
  editorial: { name: "jules & words", eyebrow: "STORIES WORTH TELLING", lines: ["Words that move.", "Ideas that stay."], caption: "An independent writer with something to say." },
  mono: { name: "sam.design", eyebrow: "DESIGN ENGINEER", lines: ["Simple by nature.", "Precise by choice."], caption: "At the intersection of design and technology." },
  form: { name: "FORM / 026", eyebrow: "EXPLORING NEW PERSPECTIVES", lines: ["Make room", "for the unexpected."], caption: "Art direction with a different point of view." },
};

/** Decorative, code-drawn thumbnails; this is not a portfolio renderer. */
export function TemplateArtwork({ variant, className }: { variant: TemplateStyle; className?: string }) {
  const copy = content[variant];

  return (
    <div aria-hidden="true" className={cn(styles.artwork, styles[variant], className)}>
      <div className={styles.artboard}>
        <div className={styles.miniHeader}>
          <span className={styles.miniBrand}>{copy.name}</span>
          <span className={styles.miniNav}>Work <span>About</span> <span>Let’s talk ↗</span></span>
        </div>
        <div className={styles.miniHero}>
          <div className={styles.miniCopy}>
            <span className={styles.miniEyebrow}>{copy.eyebrow}</span>
            <p className={styles.miniTitle}>{copy.lines[0]}<br />{copy.lines[1]}</p>
            <p className={styles.miniCaption}>{copy.caption}</p>
            <span className={styles.miniButton}>Explore my work <span>↗</span></span>
          </div>
          <div className={styles.sculpture}>
            {Array.from({ length: 10 }, (_, index) => (
              <span key={index} className={styles.petal} style={{ transform: `rotate(${index * 36}deg) translateY(-20%)` }} />
            ))}
            <span className={styles.sculptureCenter} />
          </div>
        </div>
        <div className={styles.workLabel}><span>SELECTED WORK</span><span>2024 — 2026</span></div>
        <div className={styles.miniProjects}>
          <div className={styles.miniProjectOne}><span>O</span><span>Objects<br />of interest.</span></div>
          <div className={styles.miniProjectTwo}><span className={styles.projectOrbit} /><span>A NEW PERSPECTIVE ↗</span></div>
        </div>
      </div>
    </div>
  );
}
