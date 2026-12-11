import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for using the NawmNawm Foods website.",
};

export default function TermsPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32 pb-20">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-earth leading-relaxed">
        <h1 className="font-serif text-4xl font-semibold text-dark-brown">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-earth/75">
          Draft template — to be reviewed and finalised with official company
          legal details before commercial launch.
        </p>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-semibold text-dark-brown">
            1. Informational Showcase Purpose
          </h2>
          <p className="text-sm sm:text-base">
            This website currently serves as an informational brand showcase for
            NawmNawm Foods and its upcoming MiniPoshan product range. Product
            concepts described on this website are undergoing formulation,
            laboratory testing, and regulatory review.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-semibold text-dark-brown">
            2. No Medical or Paediatric Advice
          </h2>
          <p className="text-sm sm:text-base">
            Content on this website is for general informational purposes only
            and does not constitute medical, nutritional, or paediatric advice.
            Always consult a qualified healthcare professional regarding your
            child&rsquo;s dietary needs.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-semibold text-dark-brown">
            3. Intellectual Property
          </h2>
          <p className="text-sm sm:text-base">
            All brand names, trademarks, photography, illustrations, and written
            content on this site belong to NawmNawm Foods and may not be
            reproduced without prior written permission.
          </p>
        </section>
      </article>
    </div>
  );
}
