import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/ui/primitives";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

const legal: Record<string, { title: string; intro: string; sections: { h: string; p: string }[] }> = {
  privacy: {
    title: "Privacy Policy",
    intro: "EliteSearch Global is committed to protecting the privacy and confidentiality of candidates, clients, and visitors. This policy explains how we collect, use, and safeguard your information.",
    sections: [
      { h: "Information We Collect", p: "We collect professional information you provide directly — including your CV, contact details, and career preferences — as well as limited technical data to operate and secure our website." },
      { h: "How We Use Your Information", p: "Your information is used solely to deliver executive search services, match you with relevant mandates, and communicate about opportunities. We never sell personal data to third parties." },
      { h: "Data Retention & Security", p: "We retain candidate records only as long as necessary for legitimate recruitment purposes and apply rigorous, industry-leading security controls in line with GDPR and CCPA." },
      { h: "Your Rights", p: "You may request access to, correction of, or deletion of your personal data at any time by contacting our Data Protection Officer." },
    ],
  },
  terms: {
    title: "Terms of Service",
    intro: "These terms govern your use of the EliteSearch Global website and services. By accessing our platform, you agree to these terms.",
    sections: [
      { h: "Use of Service", p: "Our website and resources are provided for professional recruitment purposes. You agree not to misuse the platform or attempt to access data you are not authorized to view." },
      { h: "Intellectual Property", p: "All content, research, and proprietary methodologies published by EliteSearch Global remain our intellectual property and may not be reproduced without written consent." },
      { h: "Limitation of Liability", p: "While we strive for accuracy, EliteSearch Global is not liable for indirect or consequential losses arising from use of the website or published market intelligence." },
    ],
  },
  "candidate-terms": {
    title: "Candidate Terms",
    intro: "These terms apply to candidates who register with or are represented by EliteSearch Global.",
    sections: [
      { h: "Representation", p: "By submitting your details you authorize us to represent your candidacy confidentially to relevant client organizations, always with your prior consent for each specific role." },
      { h: "Accuracy of Information", p: "You warrant that the information you provide is accurate and complete. Material misrepresentation may result in withdrawal of representation." },
      { h: "Confidentiality", p: "We treat your job search as strictly confidential and will never disclose your identity to a client without your explicit approval." },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    intro: "This policy explains how EliteSearch Global uses cookies and similar technologies on our website.",
    sections: [
      { h: "What Are Cookies", p: "Cookies are small text files stored on your device that help us deliver a secure, performant, and personalized browsing experience." },
      { h: "Types We Use", p: "We use strictly necessary cookies for site functionality and, with your consent, analytics cookies to understand how our content performs." },
      { h: "Managing Preferences", p: "You can manage or disable cookies through your browser settings at any time. Disabling certain cookies may affect site functionality." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(legal).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = legal[slug];
  if (!doc) return { title: "Not Found" };
  return {
    title: doc.title,
    description: doc.intro,
    alternates: { canonical: `/legal/${slug}` },
    robots: { index: true, follow: true },
  };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = legal[slug];
  if (!doc) notFound();

  return (
    <Section rhythm={false} className="bg-surface pb-section-gap pt-16">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Legal", href: "/legal/privacy" }, { name: doc.title, href: `/legal/${slug}` }]} />
      <Container className="max-w-3xl">
        <h1 className="mb-4 font-display-xl text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-on-surface sm:text-4xl">
          {doc.title}
        </h1>
        <p className="mb-2 font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
          Last updated: January 2025
        </p>
        <p className="mb-10 font-body-lg text-body-lg leading-relaxed text-on-surface-variant">{doc.intro}</p>
        <div className="space-y-8">
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2 className="mb-2 font-headline-md text-xl font-semibold text-on-surface">{s.h}</h2>
              <p className="leading-relaxed text-on-surface-variant">{s.p}</p>
            </section>
          ))}
        </div>
      </Container>
    </Section>
  );
}
