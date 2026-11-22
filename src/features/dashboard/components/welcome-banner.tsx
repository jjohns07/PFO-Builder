import { ArrowRight, MousePointer2, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { TemplateArtwork } from "@/features/templates/components/template-artwork";
import styles from "./welcome-banner.module.css";

export function WelcomeBanner() {
  return (
    <section aria-labelledby="welcome-title" className={styles.banner}>
      <div className={styles.content}>
        <p className={styles.eyebrow}><Sparkles size={13} strokeWidth={1.5} aria-hidden="true" /> BIG IDEAS START SOMEWHERE</p>
        <h2 id="welcome-title" className={styles.title}>Good work deserves<br /><span>a great portfolio.</span></h2>
        <p className={styles.description}>Bring your best work together in a space that feels unmistakably you.</p>
        <ButtonLink href="/templates" variant="light" size="small" className="mt-5 w-fit">
          Find your starting point <ArrowRight aria-hidden="true" />
        </ButtonLink>
        <p className={styles.note}>A fresh start. A world of possibilities.</p>
      </div>
      <div className={styles.artwork} aria-hidden="true">
        <div className={styles.backWindow} />
        <div className={styles.browser}>
          <div className={styles.browserBar}>
            <span className={styles.browserDots}><i /><i /><i /></span>
            <span className={styles.address}>your-name.folio</span>
            <span className={styles.browserPlus}>+</span>
          </div>
          <TemplateArtwork variant="studio" />
        </div>
        <span className={styles.cursor}><MousePointer2 size={23} fill="#c5a5ff" strokeWidth={1.5} /><span>Your next big thing</span></span>
      </div>
    </section>
  );
}
