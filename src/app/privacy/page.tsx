import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy | Prime Dispatch & Recruiting",
  description:
    "How Prime Dispatch & Recruiting handles driver applications and contact messages.",
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
        Legal
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
        Privacy
      </h1>
      <div className="mt-8 space-y-4 text-base leading-relaxed text-text-muted">
        <p>
          When you submit a driver application or contact message on this site,
          we collect the details you provide (such as name, phone, email, CDL
          notes, company, and message body) so our recruiting desk can follow up.
        </p>
        <p>
          We use that information only to respond about driving opportunities or
          fleet staffing. We do not sell your contact details. Access is limited
          to authorized staff via a protected admin inbox.
        </p>
        <p>
          Submissions are stored in our application database. You can ask us to
          update or remove a submission by contacting the desk through the site
          contact form and identifying the phone or email you used.
        </p>
        <p className="text-sm text-text-dim">
          This notice covers the marketing site and forms only. It is not legal
          advice.
        </p>
      </div>
      <Link
        href="/#contact"
        className="mt-10 inline-block text-sm text-accent hover:text-accent-hover"
      >
        ← Back to contact
      </Link>
    </main>
  );
}
