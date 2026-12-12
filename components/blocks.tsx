// Shared server-rendered blocks: marquee, labels, screens, inner-page hero, steps, contact, footer.
import Link from "next/link";
import { CONFIG, SCREENS } from "@/lib/config";
import { F, FGROUPS, MARQ, Step } from "@/lib/content";
import { Logo, ModalBtn, ModalLink, WaLink } from "./ui";
import { WaIcon } from "./icons";
import { PreviewBtn } from "./LivePreview";

export function Marquee() {
  const items = [...MARQ, ...MARQ];
  return (
    <div className="marq">
      <div className="marq-t">{items.map((m, i) => <span key={i}>{m}</span>)}</div>
    </div>
  );
}

export const Label = ({ children, serif }: { children: React.ReactNode; serif?: boolean }) => (
  <div className={`lbl ${serif ? "serif" : ""}`}>{children}</div>
);

/** A real app screen from the Figma Make POS, inside the device frame. */
export function Screen({ k }: { k: string }) {
  const s = SCREENS[k] || SCREENS.dashboard;
  return (
    <div className={`shot shot-${k}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={s.src} alt={`${s.alt} screen`} />
    </div>
  );
}

export function InnerHero({ crumbs, title, sub }: { crumbs: [string, string?][]; title: string; sub: string }) {
  return (
    <div className="phero">
      <div className="crumb">
        {crumbs.map(([label, href], i) =>
          href ? (
            <span key={i} style={{ display: "contents" }}><Link href={href}>{label}</Link><span>/</span></span>
          ) : (
            <b key={i}>{label}</b>
          )
        )}
      </div>
      <div className="grid">
        <div className="t">
          <h1>{title}</h1>
          <p>{sub}</p>
          <div className="cta">
            <ModalBtn kind="demo" cls="btn-w" label="Book a Demo" />
            <PreviewBtn cls="btn-gw" />
          </div>
        </div>
        <div className="fan">
          {["stock", "audit", "dashboard"].map((k) => (
            <div className="mini" key={k}><div className="frame"><Screen k={k} /></div></div>
          ))}
        </div>
      </div>
      <div className="torn" />
    </div>
  );
}

export function StepBoxes({ steps }: { steps: Step[] }) {
  return (
    <div>
      {steps.map(([t, d, bullets, screen], i) => (
        <div className="stepbox rv" key={i}>
          <div>
            <span className="badge">Step {i + 1}/{steps.length}</span>
            <h3>{t}</h3>
            <p>{d}</p>
            <div className="blist">{bullets.map((b) => <div key={b}>{b}</div>)}</div>
          </div>
          <div className="frame"><Screen k={screen} /></div>
        </div>
      ))}
    </div>
  );
}

export function Talk({ second = "wa" }: { second?: "wa" | "demo" }) {
  return (
    <section id="contact">
      <Label serif={second !== "wa"}>Contact Us</Label>
      <h2 className="h" style={{ marginBottom: 0 }}>Ready to simplify <b>your business?</b></h2>
      <div className="talk">
        <div className="big rv">Let’s Talk</div>
        <div className="cta">
          <ModalBtn kind="contact" cls="btn-p" label="Contact Us" />
          {second === "wa" && CONFIG.whatsapp ? (
            <WaLink className="btn btn-wa"><WaIcon /> WhatsApp</WaLink>
          ) : second === "wa" ? null : (
            <ModalBtn kind="demo" cls="btn-o" label="Book a Demo" />
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const li = (k: string) => <li key={k}><Link href={`/features/${k}/`}>{F[k].t}</Link></li>;
  return (
    <>
      <Marquee />
      <footer>
        <div>
          <Link href="/" className="logo purple" aria-label={`${CONFIG.brand} POS home`}><Logo /></Link>
          <h3>Point of sale,<br />made simple.</h3>
          <p className="fp">See {CONFIG.brand} in action. Book a free demo and we will show you how it fits your shops.</p>
          <div className="soc">
            <span>© {new Date().getFullYear()} {CONFIG.legalName}. {CONFIG.brand} POS is a product of {CONFIG.legalName}. All rights reserved.</span>
          </div>
        </div>
        <div style={{ gridColumn: "span 2" }}>
          <h4>Features</h4>
          <div className="fcols">
            <div><h5>Head Office</h5><ul>{FGROUPS["Head Office"].map(li)}<li><Link href="/portals/owner/">System Admin & Roles</Link></li></ul></div>
            <div><h5>Shop Counter</h5><ul>{FGROUPS["Shop Counter"].map(li)}</ul></div>
          </div>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link href="/about/">About</Link></li>
            <li><ModalLink kind="contact">Contact us</ModalLink></li>
            <li><Link href="/faq/">FAQs</Link></li>
            <li><Link href="/privacy/">Privacy Policy</Link></li>
            <li><Link href="/terms/">Terms of Service</Link></li>
            <li><Link href="/refund/">Refund Policy</Link></li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export function SimpleHero({ crumb, title, sub, minH = 330 }: { crumb: string; title: string; sub?: string; minH?: number }) {
  return (
    <div className="phero" style={{ minHeight: minH, textAlign: "center" }}>
      <div className="crumb"><Link href="/">Home</Link><span>/</span><b>{crumb}</b></div>
      <h1 style={{ marginTop: 40, fontSize: 46 }}>{title}</h1>
      {sub && <p style={{ maxWidth: 560 }}>{sub}</p>}
      <div className="torn" />
    </div>
  );
}
