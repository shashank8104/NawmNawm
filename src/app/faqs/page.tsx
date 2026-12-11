import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ_CATEGORIES } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common parent questions about NawmNawm Foods, MiniPoshan, ingredients, preparation, quality testing, and enquiries.",
};

export default function FAQsPage() {
  return (
    <div className="bg-ivory pt-28 sm:pt-32 pb-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="font-hand text-2xl text-earth">
            Honest, clear answers
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-dark-brown">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-earth/90 leading-relaxed">
            Everything you might want to know about NawmNawm Foods and our
            upcoming MiniPoshan range.
          </p>
        </div>

        <div className="space-y-10">
          {FAQ_CATEGORIES.map((category) => (
            <section key={category.id} className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-dark-brown border-b border-sand/30 pb-2">
                {category.title}
              </h2>
              <Accordion items={category.items} />
            </section>
          ))}
        </div>

        <div className="rounded-[2rem] bg-sage/35 border border-olive/35 p-8 text-center space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-dark-brown">
            Still have a question?
          </h2>
          <p className="text-sm sm:text-base text-earth/90">
            We&rsquo;d love to hear from you. Reach out directly through our
            enquiry form.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded-full bg-dark-brown px-7 py-3 text-sm font-medium text-ivory hover:bg-earth transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
