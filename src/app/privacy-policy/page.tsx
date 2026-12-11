import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for NawmNawm Foods website visitors and enquiries.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32 pb-20">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-earth leading-relaxed">
        <h1 className="font-serif text-4xl font-semibold text-dark-brown">
          Privacy Policy
        </h1>
        <p className="text-sm text-earth/75">
          Draft template — to be reviewed and finalised with official company
          legal details before commercial launch.
        </p>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-semibold text-dark-brown">
            1. Information We Collect
          </h2>
          <p className="text-sm sm:text-base">
            When you submit an enquiry through our Contact Us form or share your
            email address for launch updates, we collect the contact details you
            voluntarily provide (such as your name, email address, optional phone
            number, and message).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-semibold text-dark-brown">
            2. How We Use Information
          </h2>
          <p className="text-sm sm:text-base">
            We use this information solely to respond to your enquiries, share
            requested updates about NawmNawm Foods and MiniPoshan, and improve
            our website experience. We do not sell your personal information.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-semibold text-dark-brown">
            3. Analytics &amp; Cookies
          </h2>
          <p className="text-sm sm:text-base">
            Where privacy-conscious analytics are enabled, aggregated usage
            events help us understand how visitors explore our website.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-semibold text-dark-brown">
            4. Contact
          </h2>
          <p className="text-sm sm:text-base">
            For any privacy questions, please reach out via our Contact Us page.
          </p>
        </section>
      </article>
    </div>
  );
}
