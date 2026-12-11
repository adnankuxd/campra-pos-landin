import type { Metadata } from "next";
import Link from "next/link";
import { CONFIG } from "@/lib/config";
import { Footer, SimpleHero } from "@/components/blocks";

export const metadata: Metadata = { title: `Privacy Policy — ${CONFIG.brand} POS` };

export default function Privacy() {
  const B = `${CONFIG.brand} POS`;
  return (
    <>
      <SimpleHero crumb="Privacy Policy" title="Privacy Policy" minH={300} />
      <div className="doc">
        <p><b>Last updated:</b> {CONFIG.legalUpdated}</p>
        <p>
          This policy explains what personal data <b>{CONFIG.legalName}</b> ({CONFIG.country}) collects when you use the {B} website, apps and
          software (the &ldquo;Service&rdquo;), why, who we share it with and what rights you have. We are the controller for the data on our
          website and for your account and billing details. For the business records your shop puts into the Service, your business decides what is
          entered and we process it on your behalf.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li><b>Account details:</b> names, mobile numbers or email addresses, roles and the shop each login belongs to. PINs and passwords are stored only in encrypted (hashed) form.</li>
          <li><b>Business records:</b> shops, items, prices, sales and receipts, stock, purchases, suppliers, expenses, staff details such as names, roles, shifts, salaries, attendance and leave, and photos of invoices or bills.</li>
          <li><b>Usage and device data:</b> when each login signs in, which device and app version is used, an audit log of changes, and technical logs used to keep the Service secure and working.</li>
          <li><b>Website enquiries:</b> the name, business, phone, city and message you send through our contact or demo forms.</li>
          <li><b>Billing details:</b> the plan, number of shops, billing dates and status of your subscription. Card details are entered on Paddle&rsquo;s checkout and are never seen or stored by us.</li>
        </ul>

        <h2>Why we use it</h2>
        <ul>
          <li>To provide the Service: billing, stock, reports, alerts and syncing between devices (performing our contract with you).</li>
          <li>To manage your subscription and send service messages such as shift-close or payment alerts (contract).</li>
          <li>To keep the Service secure, prevent fraud and fix problems (our legitimate interest).</li>
          <li>To answer enquiries and support requests (legitimate interest, or steps before a contract).</li>
          <li>To meet legal and tax duties, including FBR invoicing where your business switches it on (legal obligation).</li>
        </ul>
        <p>We do not sell personal data, and we do not use your business records for advertising.</p>

        <h2>Who we share it with</h2>
        <ul>
          <li><b>Paddle.com</b>, our Merchant of Record, which handles checkout, payments, invoices, sales tax and refunds. Paddle processes your payment details under its own <a href="https://www.paddle.com/legal/privacy" target="_blank" rel="noopener noreferrer">privacy notice</a>.</li>
          <li><b>Supabase</b>, which hosts our database, logins and file storage. Live data is stored in the Mumbai (ap-south-1) region.</li>
          <li><b>Vercel</b>, which hosts our website and web app.</li>
          <li><b>Message providers</b> used to send alerts by app notification, SMS, WhatsApp or email, only for the alerts your business turns on.</li>
          <li><b>FBR</b>, only for invoice data, and only when your business switches FBR integration on.</li>
          <li><b>Your own Google Drive</b>, if your business sets up our weekly backup. The backup is written into your Google account, not ours.</li>
          <li>Authorities, when the law requires it.</li>
        </ul>
        <p>Some of these providers process data outside {CONFIG.country}. We only use providers that protect data with contracts and industry-standard security.</p>

        <h2>How long we keep it</h2>
        <ul>
          <li>Business records and account details: for as long as your business uses the Service, and afterwards until you ask us to delete them. We do not delete them automatically when a subscription ends, so you can come back to them.</li>
          <li>Billing records: as long as tax and accounting law requires.</li>
          <li>Website enquiries: up to 2 years after our last contact.</li>
          <li>Technical logs: up to 90 days.</li>
        </ul>

        <h2>Security</h2>
        <p>
          Data is encrypted in transit (HTTPS) and at rest. Each login can only see the shops and screens its role allows, every change is written to
          an audit log that cannot be edited, and data is backed up daily.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask to see, correct, export or delete your personal data, or object to how we use it. Staff of a shop should first contact their
          employer, who controls their records. Contact us at <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> and we will reply within 30 days.
          If you are in a country with a data protection authority, you can also complain to it.
        </p>

        <h2>Cookies and local storage</h2>
        <p>
          We use only what is needed for the Service to work: keeping you signed in, remembering your theme (light or dark) and language, and saving
          bills on the device when there is no internet. We do not use advertising cookies. Paddle&rsquo;s checkout may set its own cookies when you pay.
        </p>

        <h2>Children</h2>
        <p>The Service is for businesses and is not meant for anyone under 18.</p>

        <h2>Changes</h2>
        <p>If we change this policy in an important way, we will tell you by email or in the app before the change applies.</p>

        <h2>Contact</h2>
        <p>
          {CONFIG.legalName} · <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> · {CONFIG.supportPhone}. See also our{" "}
          <Link href="/terms/">Terms of Service</Link> and <Link href="/refund/">Refund Policy</Link>.
        </p>
      </div>
      <Footer />
    </>
  );
}
