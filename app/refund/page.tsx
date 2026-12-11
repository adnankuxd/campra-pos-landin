import type { Metadata } from "next";
import Link from "next/link";
import { CONFIG } from "@/lib/config";
import { Footer, SimpleHero } from "@/components/blocks";

export const metadata: Metadata = { title: `Refund Policy — ${CONFIG.brand} POS` };

export default function Refund() {
  const B = `${CONFIG.brand} POS`;
  return (
    <>
      <SimpleHero crumb="Refund Policy" title="Refund Policy" minH={300} />
      <div className="doc">
        <p><b>Last updated:</b> {CONFIG.legalUpdated}</p>
        <p>
          We want you to be happy with {B}. This policy explains how refunds work for {B} subscriptions sold by {CONFIG.legalName}.
          Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders, and Paddle
          handles all refunds.
        </p>

        <h2>14-day money-back guarantee</h2>
        <p>
          If you are not happy with {B} for any reason, you can ask for a <b>full refund within 14 days</b> of any payment: your first payment
          after the free trial, a monthly or yearly renewal, or an extra charge for adding shops or changing plan. No questions asked.
        </p>

        <h2>Free trial</h2>
        <p>
          Every new subscription starts with a 14-day free trial. Nothing is charged during the trial. If you cancel before the trial ends, you are
          never charged. The 14-day money-back period above starts again from the first payment after the trial.
        </p>

        <h2>How to ask for a refund</h2>
        <ul>
          <li>Go to <a href="https://paddle.net" target="_blank" rel="noopener noreferrer">paddle.net</a>, find your order with the email address you used at checkout, and ask for a refund; or</li>
          <li>email us at <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> or call {CONFIG.supportPhone} with the email address you used at checkout, and we will ask Paddle to refund you.</li>
        </ul>
        <p>
          Refunds go back to the card or payment method you paid with. Paddle usually processes them within 5 business days. How long it then takes
          to show in your account depends on your bank.
        </p>

        <h2>After 14 days</h2>
        <p>
          You can cancel at any time and you will not be charged again. The Service keeps working until the end of the period you have already paid
          for. Payments older than 14 days are not refunded, unless the law in your country gives you a right to a refund.
        </p>

        <h2>Your data</h2>
        <p>
          A refund or cancellation never deletes your business records. You can ask us for a copy of your data at any time; see our{" "}
          <Link href="/privacy/">Privacy Policy</Link>.
        </p>

        <h2>Contact</h2>
        <p>
          {CONFIG.legalName} · <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> · {CONFIG.supportPhone}. This policy forms part of our{" "}
          <Link href="/terms/">Terms of Service</Link>.
        </p>
      </div>
      <Footer />
    </>
  );
}
