import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Container, Grid } from '@/components/layout';
import ScrollReveal from '@/components/atoms/ScrollReveal';
import FooterSection from '@/components/organisms/FooterSection';

export const metadata: Metadata = {
  title: 'Privacy Policy & Legal Notice',
  description: 'Privacy policy and legal notice for mikedebastiani.ch.',
  alternates: { canonical: '/legal' },
};

const LAST_UPDATED = 'December 2026';
const CONTACT_EMAIL = 'hello@mikedebastiani.ch';

interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

const mail = (
  <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2 hover:text-primary-950">
    {CONTACT_EMAIL}
  </a>
);

const legalNotice: LegalSection[] = [
  {
    id: 'responsible',
    title: 'Responsible for this website',
    content: (
      <p>
        Mike De Bastiani
        <br />
        Canton of Aargau, Switzerland
        <br />
        Email: {mail}
      </p>
    ),
  },
  {
    id: 'content',
    title: 'Content',
    content: (
      <p>
        This is a personal portfolio. I take care to keep its content accurate and up to date, but I
        cannot guarantee that it is complete or correct at all times. Project descriptions reflect my
        own perspective and do not represent the views of former employers, clients or universities.
      </p>
    ),
  },
  {
    id: 'links',
    title: 'External links',
    content: (
      <p>
        This website links to external websites. I have no influence on their content and accept no
        responsibility for it. The respective operator is responsible for the content of linked pages.
      </p>
    ),
  },
  {
    id: 'copyright',
    title: 'Copyright',
    content: (
      <p>
        Texts, images and designs on this website are protected by copyright. Reuse requires my prior
        written consent, unless stated otherwise. Work created in team projects belongs to the
        respective team members.
      </p>
    ),
  },
];

const privacyPolicy: LegalSection[] = [
  {
    id: 'controller',
    title: '1. Controller',
    content: (
      <p>
        The controller responsible for processing personal data on this website under the Swiss
        Federal Act on Data Protection (FADP) is Mike De Bastiani, Canton of Aargau, Switzerland
        ({mail}). Where the EU General Data Protection Regulation (GDPR) applies, this policy covers
        it as well.
      </p>
    ),
  },
  {
    id: 'summary',
    title: '2. In short',
    content: (
      <p>
        This website uses no cookies for tracking, no analytics and no advertising. Personal data is
        only processed where it is technically necessary to deliver the website, or when you contact
        me yourself.
      </p>
    ),
  },
  {
    id: 'hosting',
    title: '3. Hosting and server logs',
    content: (
      <p>
        This website is hosted by Vercel Inc. (USA). When you visit it, the server automatically
        records technical data such as your IP address, date and time of access, the page requested,
        browser type and operating system. This data is needed to deliver the website securely and
        reliably, is not combined with other data and is deleted after a short period.
      </p>
    ),
  },
  {
    id: 'cms',
    title: '4. Content delivery (Sanity)',
    content: (
      <p>
        Texts, images, videos and documents are managed with the content management system Sanity
        (Sanity Inc., USA) and delivered via its content delivery network. To load this content, your
        browser connects to Sanity&apos;s servers, which therefore receive your IP address.
      </p>
    ),
  },
  {
    id: 'fonts',
    title: '5. Fonts',
    content: (
      <>
        <p>
          The fonts used throughout this website are hosted on this website&apos;s own server. No
          connection to Google is made to load them.
        </p>
        <p>
          Some individual content blocks, for example in case studies, use fonts from Google Fonts
          (Google LLC, USA). When such a block is displayed, your browser loads the font directly from
          Google&apos;s servers, and Google receives your IP address. Google states that this data is
          used only to deliver the fonts. More information:{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-primary-950"
          >
            Google Privacy Policy
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    title: '6. Contact by email and booking a call',
    content: (
      <p>
        If you contact me by email, I use the data you send (such as your name, email address and
        message) only to reply to your request. Booking a call takes you to Cal.com, an external
        service whose own privacy policy applies.
      </p>
    ),
  },
  {
    id: 'external',
    title: '7. External platforms',
    content: (
      <p>
        Links to LinkedIn, Behance, GitHub and Cal.com are plain links. No data is sent to these
        platforms until you click a link and leave this website.
      </p>
    ),
  },
  {
    id: 'abroad',
    title: '8. Disclosure abroad',
    content: (
      <p>
        The service providers named above may process data in the USA or other countries. Where
        these countries do not offer adequate data protection, transfers rely on appropriate
        safeguards, such as the Swiss-U.S. Data Privacy Framework or standard contractual clauses.
      </p>
    ),
  },
  {
    id: 'rights',
    title: '9. Your rights',
    content: (
      <p>
        You have the right to request information about your personal data, and to have it corrected
        or deleted. To do so, email me at {mail}. You can also lodge a complaint with the Federal Data
        Protection and Information Commissioner (FDPIC) or, if you are in the EU, with your local
        supervisory authority.
      </p>
    ),
  },
  {
    id: 'changes',
    title: '10. Changes',
    content: (
      <p>
        I may update this policy when the website or the legal situation changes. The current version
        is always published on this page.
      </p>
    ),
  },
];

function SectionList({ sections }: { sections: LegalSection[] }) {
  return (
    <div className="flex flex-col gap-8">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="flex flex-col gap-2">
          <h3 className="font-sans font-medium text-base md:text-lg leading-[1.3] text-primary-950">
            {section.title}
          </h3>
          <div className="flex flex-col gap-3 font-sans text-base leading-[1.5] text-primary-500">
            {section.content}
          </div>
        </section>
      ))}
    </div>
  );
}

export default function LegalPage() {
  return (
    <main>
      <Container>
        <div className="flex flex-col gap-14 md:gap-20 pt-12 md:pt-20 pb-12 md:pb-20">
          <Grid>
            <ScrollReveal className="col-span-4 md:col-span-6 xl:col-span-7 flex flex-col gap-4">
              <h1 className="font-sans font-medium text-3xl md:text-4xl leading-[1.15] text-primary-950">
                Privacy Policy &amp; Legal Notice
              </h1>
              <p className="font-mono text-sm leading-[1.4] text-primary-400">
                Last updated: {LAST_UPDATED}
              </p>
            </ScrollReveal>
          </Grid>

          <Grid>
            <ScrollReveal className="col-span-4 md:col-span-6 xl:col-span-7 flex flex-col gap-8">
              <h2 className="font-sans font-medium text-2xl leading-[1.2] text-primary-950">
                Legal Notice
              </h2>
              <SectionList sections={legalNotice} />
            </ScrollReveal>
          </Grid>

          <Grid>
            <ScrollReveal className="col-span-4 md:col-span-6 xl:col-span-7 flex flex-col gap-8">
              <h2 className="font-sans font-medium text-2xl leading-[1.2] text-primary-950">
                Privacy Policy
              </h2>
              <SectionList sections={privacyPolicy} />
            </ScrollReveal>
          </Grid>
        </div>
      </Container>
      <FooterSection />
    </main>
  );
}
