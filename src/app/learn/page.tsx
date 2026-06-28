import Disclaimer from '@/components/ui/Disclaimer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Learn About IPOs - Beginner Guide',
  description:
    'Learn about IPOs in India - what is an IPO, how to apply, mainboard vs SME, allotment process, and important IPO terminology explained simply.',
};

const sections = [
  {
    id: 'what-is-ipo',
    title: 'What is an IPO?',
    content: `An Initial Public Offering (IPO) is when a private company offers its shares to the public for the first time. By buying IPO shares, you become a part-owner of the company.

Companies go public to raise money for expansion, pay off debts, or allow early investors to sell their shares. Once listed, the company's shares can be traded on stock exchanges like NSE and BSE.

For example, if a company issues 1 crore shares at ₹100 each, it raises ₹100 crore from the public. Investors who buy these shares can later sell them on the stock exchange at the market price.`,
  },
  {
    id: 'mainboard-vs-sme',
    title: 'Mainboard vs SME IPO',
    content: `There are two types of IPOs in India:

**Mainboard IPO** — For large, established companies. These are listed on both NSE and BSE. The minimum application amount is typically ₹14,000-15,000. Companies must have a minimum post-issue paid-up capital of ₹10 crore and meet strict SEBI eligibility criteria.

**SME IPO** — For small and medium enterprises. These are listed on NSE Emerge or BSE SME platforms. The minimum application amount is typically ₹1,00,000 or more. SME IPOs have simpler listing requirements and are suited for smaller companies looking to raise capital.

Key differences:
- Mainboard IPOs have higher liquidity and stricter regulations
- SME IPOs have a higher minimum investment but can offer higher returns
- Mainboard companies have a longer track record
- SME IPOs may carry higher risk due to the smaller size of companies`,
  },
  {
    id: 'how-allotment-works',
    title: 'How IPO Allotment Works',
    content: `IPO allotment follows a process set by SEBI:

**1. Application** — You apply through your demat account during the IPO window (usually 3 days).

**2. Categorization** — Applications are grouped into categories:
- Retail Individual Investors (RII) — Up to ₹2 lakh investment
- Non-Institutional Investors (NII / HNI) — Above ₹2 lakh
- Qualified Institutional Buyers (QIB) — Mutual funds, banks, FIIs

**3. Oversubscription** — If more people apply than shares available, the IPO is oversubscribed. For retail investors, if oversubscribed, allotment is done by lottery (each applicant gets 1 lot or nothing). For HNI category, allotment is proportional.

**4. Basis of Allotment** — Published about 7 days after IPO closes. You can check if you received shares.

**5. Refund** — If you don't get allotment, your blocked amount (via ASBA) is released back to your bank account.

**6. Listing** — Shares are credited to your demat account and trading begins on the listing date.`,
  },
  {
    id: 'how-to-apply',
    title: 'How to Apply for an IPO',
    content: `You need three things to apply for an IPO:
- A bank account
- A demat account (with a broker like Zerodha, Groww, Angel One, etc.)
- PAN card linked to both

**Steps to apply:**

**Step 1:** Log in to your broker's app or website during the IPO period.

**Step 2:** Go to the IPO section and select the IPO you want to apply for.

**Step 3:** Choose the number of lots (minimum 1 lot) and the bid price (usually at the cut-off price for retail investors).

**Step 4:** Enter your UPI ID for payment authorization.

**Step 5:** Approve the payment mandate on your UPI app (like Google Pay, PhonePe, or BHIM). The amount will be blocked (not debited) in your account via ASBA.

**Step 6:** Wait for the allotment. Check the allotment status on the registrar's website after the basis of allotment is published.

**Important:** You can apply from multiple demat accounts (one application per PAN per account), but applying with the same PAN from the same category multiple times will result in rejection.`,
  },
  {
    id: 'terminology',
    title: 'Important IPO Terminology',
    terms: [
      {
        term: 'Price Band',
        definition:
          'The range within which investors can bid. The lower end is the floor price and the upper end is the cap price.',
      },
      {
        term: 'Lot Size',
        definition:
          'The minimum number of shares you must apply for. You can only apply in multiples of the lot size.',
      },
      {
        term: 'Face Value',
        definition:
          'The nominal value of one share as stated in the company\'s charter. Usually ₹1, ₹2, ₹5, or ₹10.',
      },
      {
        term: 'Issue Size',
        definition:
          'The total value of shares being offered in the IPO. Calculated as number of shares × issue price.',
      },
      {
        term: 'ASBA',
        definition:
          'Application Supported by Blocked Amount. Your money is blocked in your bank account (not debited) until allotment. If not allotted, the block is released.',
      },
      {
        term: 'Cut-off Price',
        definition:
          'When you bid at cut-off, you agree to pay whatever final price is decided. Only available for retail investors.',
      },
      {
        term: 'GMP (Grey Market Premium)',
        definition:
          'The unofficial premium at which IPO shares trade before listing. A positive GMP indicates expected listing gains. This is not regulated by SEBI.',
      },
      {
        term: 'Oversubscription',
        definition:
          'When the total demand (applications) exceeds the number of shares offered. Expressed as a multiple (e.g., 5x means 5 times oversubscribed).',
      },
      {
        term: 'Registrar',
        definition:
          'The entity appointed to handle IPO applications, allotment, and refunds. Examples: Link Intime, KFin Technologies.',
      },
      {
        term: 'Lead Manager (BRLM)',
        definition:
          'The investment bank(s) managing the IPO process — from preparing documents to pricing and marketing the issue.',
      },
      {
        term: 'DRHP / RHP',
        definition:
          'Draft Red Herring Prospectus (filed with SEBI for approval) and Red Herring Prospectus (final document with price band). Contains all IPO details.',
      },
      {
        term: 'Listing Day',
        definition:
          'The day shares start trading on the stock exchange. The opening price may differ significantly from the IPO price.',
      },
    ],
  },
];

export default function LearnPage() {
  return (
    <div className="container-custom py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Learn About IPOs
        </h1>
        <p className="text-gray-500 mt-1">
          A beginner-friendly guide to understanding IPOs in India
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <nav className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-4 sticky top-20">
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">
              Contents
            </h3>
            <ul className="space-y-1">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-3 space-y-8">
          {sections.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="bg-white rounded-xl border border-gray-200 p-6 scroll-mt-20"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {section.title}
              </h2>

              {'content' in section && section.content && (
                <div className="prose prose-sm prose-gray max-w-none">
                  {section.content.split('\n\n').map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm text-gray-600 leading-relaxed mb-4 last:mb-0 whitespace-pre-line"
                      dangerouslySetInnerHTML={{
                        __html: paragraph.replace(
                          /\*\*(.*?)\*\*/g,
                          '<strong class="text-gray-900">$1</strong>'
                        ),
                      }}
                    />
                  ))}
                </div>
              )}

              {'terms' in section && section.terms && (
                <div className="space-y-4">
                  {section.terms.map((item) => (
                    <div
                      key={item.term}
                      className="border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                    >
                      <dt className="text-sm font-semibold text-gray-900 mb-1">
                        {item.term}
                      </dt>
                      <dd className="text-sm text-gray-600">
                        {item.definition}
                      </dd>
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}

          <Disclaimer />
        </div>
      </div>
    </div>
  );
}
