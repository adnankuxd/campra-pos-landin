import type { Metadata } from "next";
import Link from "next/link";
import { CONFIG } from "@/lib/config";
import { Footer, SimpleHero } from "@/components/blocks";

export const metadata: Metadata = { title: `Terms of Service — ${CONFIG.brand} POS` };

export default function Terms() {
  const B = `${CONFIG.brand} POS`;
  return (
    <>
      <SimpleHero crumb="Terms of Service" title="Terms of Service" minH={300} />
      <div className="doc">
        <p><b>Last updated:</b> {CONFIG.legalUpdated}</p>
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) are an agreement between you (the business that signs up, and every person who uses the
          service for it) and <b>{CONFIG.legalName}</b>, {CONFIG.country} (&ldquo;{CONFIG.brand}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). They cover
          the {B} software, apps and website at {CONFIG.siteUrl.replace("https://", "")} and its subdomains (the &ldquo;Service&rdquo;). By creating an
          account, starting a free trial or paying for a subscription, you agree to these Terms, our <Link href="/privacy/">Privacy Policy</Link> and
          our <Link href="/refund/">Refund Policy</Link>.
        </p>

        <h2>1. Who sells the subscription</h2>
        <p>
          Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides
          all customer service inquiries and handles returns.
        </p>
        <p>
          This means that when you buy a {B} subscription you pay Paddle, and Paddle&rsquo;s{" "}
          <a href="https://www.paddle.com/legal/checkout-buyer-terms" target="_blank" rel="noopener noreferrer">Buyer Terms</a> also apply to the
          payment. Paddle adds any sales tax or VAT that applies in your country and sends you the receipt and invoice.
        </p>

        <h2>2. The Service</h2>
        <p>
          {B} is point-of-sale and back-office software for shops: billing at the counter, stock and expiry, purchases from suppliers, shift close,
          staff, expenses, audit reports and alerts. It runs in a web browser and as an installable app on phones and computers, and it can keep
          billing for a while without internet. Hardware such as barcode scanners, receipt printers and computers is not part of the Service.
        </p>

        <h2>3. Accounts and logins</h2>
        <ul>
          <li>You must give correct business details and keep them up to date.</li>
          <li>The owner of the business account decides who gets a login and what each login can do. You are responsible for everything done with your logins.</li>
          <li>Keep PINs and passwords private. Tell us straight away if you think a login has been misused.</li>
          <li>You must be at least 18 years old and allowed to make agreements for your business.</li>
        </ul>

        <h2>4. Plans, prices and free trial</h2>
        <ul>
          <li>Plans and prices are shown on our <Link href="/#pricing">pricing section</Link> and in the app before you pay. Prices are per shop, in US dollars, and do not include sales tax, which Paddle adds where it applies.</li>
          <li>Each plan has a limit on the number of shops. If you add shops, the number of shops on your subscription is updated and the difference is charged or credited for the rest of the billing period.</li>
          <li>New subscriptions start with a <b>14-day free trial</b>. A card is needed to start the trial. If you do not cancel before the trial ends, the first payment is taken on the last day of the trial.</li>
          <li>We may change prices for future billing periods. We will tell you at least 30 days before a price change applies to you, and you can cancel before it does.</li>
        </ul>

        <h2>5. Billing and renewal</h2>
        <ul>
          <li>Subscriptions renew automatically every month or every year, depending on the plan you choose, until you cancel.</li>
          <li>Payment is taken in advance at the start of each billing period through Paddle.</li>
          <li>Changing to a different plan takes effect straight away. The difference is charged or credited for the rest of the current period. Plans cannot be changed during the free trial.</li>
        </ul>

        <h2>6. Cancelling</h2>
        <p>
          You can cancel at any time from <b>Settings → OneLook subscription → Manage billing</b> in the app, or by contacting us. When you cancel,
          the Service keeps working until the end of the period you have already paid for, and the subscription then ends. Refunds are covered in
          our <Link href="/refund/">Refund Policy</Link>.
        </p>

        <h2>7. Failed payments and access</h2>
        <p>
          If a payment fails, Paddle will try again and you can update your card in the app. Your staff can keep using the Service for 7 days after
          a failed payment or after a subscription ends. After that, staff logins are paused (always at 8am, never in the middle of a shift) until
          the subscription is renewed. The owner can always open the billing page to renew. Bills already saved on a device without internet are
          still sent when it reconnects.
        </p>

        <h2>8. Your data</h2>
        <ul>
          <li>All business data you put into the Service (items, prices, sales, stock, staff, photos) belongs to you.</li>
          <li>We do not delete your business records when a subscription ends or is paused. You can ask us for a copy of your data at any time.</li>
          <li>If you want your data deleted, contact us. We delete it within 30 days, except for records the law requires us to keep.</li>
          <li>How we handle personal data is explained in our <Link href="/privacy/">Privacy Policy</Link>.</li>
        </ul>

        <h2>9. Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>use the Service for anything illegal, including tax fraud or selling prohibited goods;</li>
          <li>try to get into other customers&rsquo; data, break or overload the Service, or get around its security or billing;</li>
          <li>copy, resell or rent the Service, or reverse-engineer it, except where the law allows it;</li>
          <li>upload malware or content that you have no right to use.</li>
        </ul>
        <p>We may pause an account that breaks these rules, after telling you where possible.</p>

        <h2>10. Tax and FBR</h2>
        <p>
          The Service can help you prepare invoices and, where you switch it on, send them to Pakistan&rsquo;s Federal Board of Revenue (FBR). You
          remain responsible for your own tax registration, tax rates and filings.
        </p>

        <h2>11. Availability and support</h2>
        <p>
          We work to keep the Service running all the time, but there may be short breaks for maintenance or problems outside our control (such as
          internet, power or third-party outages). Counters keep billing offline during such breaks. Support is available by email at{" "}
          <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> and by phone or WhatsApp at {CONFIG.supportPhone}, during business hours in {CONFIG.country}.
        </p>

        <h2>12. Liability</h2>
        <p>
          The Service is provided &ldquo;as is&rdquo;. To the extent the law allows, we are not liable for indirect losses, lost profits or lost data
          caused by misuse, wrong entries or events outside our control, and our total liability to you in any 12 months is limited to the amount
          you paid us for the Service in that period. Nothing in these Terms limits rights you have under consumer protection laws that cannot be
          excluded.
        </p>

        <h2>13. Changes to these Terms</h2>
        <p>
          We may update these Terms. If a change is important, we will tell you by email or in the app at least 30 days before it applies. If you
          keep using the Service after that, the new Terms apply.
        </p>

        <h2>14. Governing law</h2>
        <p>These Terms are governed by the laws of {CONFIG.country}, and the courts of {CONFIG.country} decide any dispute, except where your local consumer law says otherwise.</p>

        <h2>15. Contact</h2>
        <p>
          {CONFIG.legalName} · Email <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> · Phone {CONFIG.supportPhone}. For questions about a
          payment, a receipt or a refund you can also contact Paddle at{" "}
          <a href="https://paddle.net" target="_blank" rel="noopener noreferrer">paddle.net</a>.
        </p>
      </div>
      <Footer />
    </>
  );
}
