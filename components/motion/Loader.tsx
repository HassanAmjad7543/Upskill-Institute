import { readFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/content/site";
import "./loader.css";

// Runs before the loader paints: show it once per tab session, never with reduced motion.
const DECIDE = `(()=>{const d=document.documentElement;try{if(sessionStorage.getItem("ldr")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.loader="skip";return}sessionStorage.setItem("ldr","1")}catch(e){}d.dataset.loader="run"})()`;

// The logo's parts (cloche, letters, star, swoosh) are animated one by one, so it is inlined, not an <img>.
const logo = readFileSync(join(process.cwd(), "public/logo.svg"), "utf8").replace(/<\?xml[^>]*>\s*/, "");

/**
 * Loading screen: the logo plates itself up (cloche drops, letters pop, star spins in, swoosh draws), then a
 * gold swoosh sweeps the screen away (~3.9s). Pure CSS from the first paint; decorative, so hidden from
 * screen readers and never blocks clicks. The hero and arch band wait for it via --intro (loader.css).
 */
export function Loader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: DECIDE }} />
      <div className="ldr" aria-hidden="true">
        <div className="ldr-pane">
          <div className="ldr-logo" dangerouslySetInnerHTML={{ __html: logo }} />
          <p className="ldr-hint">{site.loaderHint}</p>
        </div>
        <div className="ldr-sweep" />
      </div>
    </>
  );
}
