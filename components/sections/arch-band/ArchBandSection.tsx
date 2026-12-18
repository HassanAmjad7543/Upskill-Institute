import { archBand } from "@/content/home";
import styles from "./arch-band.module.css";

/** Path the band and its text follow (canvas coordinates, 1440 wide). */
const CURVE = "M-40 300 C 200 170, 470 112, 720 90 C 950 70, 1180 74, 1480 104";
/** Length the running text is stretched to; two copies loop seamlessly. */
const RUN = 3407;
/**
 * Runs as the HTML is parsed, so it does not wait for the page's JavaScript: if the band starts below
 * the first screen (phones), its draw-in is held until it scrolls into view. Without scripts it simply plays.
 */
const WAIT_FOR_VIEW = `(()=>{const e=document.getElementById("arch-band");if(!e||!("IntersectionObserver"in window)||e.getBoundingClientRect().top<innerHeight*.85)return;e.dataset.wait="";const o=new IntersectionObserver(t=>{if(t.some(x=>x.isIntersecting)){o.disconnect();e.dataset.go="";delete e.dataset.wait}},{rootMargin:"0px 0px -15% 0px"});o.observe(e)})()`;

/**
 * Curved burgundy band. It draws itself in from the left over 1.3s after the hero heading (CSS, so it
 * starts with the first paint) and reveals the running text with it; then the text keeps sliding along
 * the curve. Reduced motion: drawn at once, with one still line of text.
 */
export function ArchBandSection() {
  return (
    <div id="arch-band" className={styles.wrap} suppressHydrationWarning>
      <div className={styles.band}>
        <svg role="img" aria-label={archBand.label} viewBox="0 0 1440 370">
          <defs>
            <path id="arch-band-curve" d={CURVE} />
            <mask id="arch-band-mask" maskUnits="userSpaceOnUse" x="-400" y="-300" width="2400" height="1000">
              <path
                className={styles.draw}
                d={CURVE}
                pathLength={1}
                fill="none"
                stroke="#fff"
                strokeWidth="160"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
          </defs>
          <path
            className={styles.draw}
            d={CURVE}
            pathLength={1}
            fill="none"
            stroke="var(--color-burgundy)"
            strokeWidth="154"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g mask="url(#arch-band-mask)">
            <g className={styles.run} aria-hidden="true">
              {[0, RUN].map((start) => (
                <text key={start} className={styles.text} fill="var(--color-ivory)">
                  <textPath
                    href="#arch-band-curve"
                    startOffset={start}
                    textLength={RUN}
                    lengthAdjust="spacing"
                    dominantBaseline="central"
                  >
                    {archBand.before}
                    <tspan fill="var(--color-gold)" fontStyle="italic">
                      {archBand.highlight}
                    </tspan>
                    {archBand.after}
                    <animate
                      attributeName="startOffset"
                      from={start}
                      to={start - RUN}
                      dur="45s"
                      repeatCount="indefinite"
                    />
                  </textPath>
                </text>
              ))}
            </g>
            <g className={styles.still} aria-hidden="true">
              <text className={styles.text} fill="var(--color-ivory)">
                <textPath
                  href="#arch-band-curve"
                  startOffset="50%"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  <tspan fill="var(--color-gold)" fontStyle="italic">
                    {archBand.highlight}
                  </tspan>
                </textPath>
              </text>
            </g>
          </g>
        </svg>
      </div>
      <script dangerouslySetInnerHTML={{ __html: WAIT_FOR_VIEW }} />
    </div>
  );
}
