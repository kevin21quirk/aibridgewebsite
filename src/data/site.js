// Single source of truth for the things every page repeats. One primary call to action,
// worded the same everywhere, so visitors always know what the next step is.
export const PRIMARY_CTA = 'Book a free consultation'
export const CTA_NOTE = "No obligation. We'll tell you honestly if AI isn't the right fit."

export const PHONE_HREF = 'tel:+447359969266'
export const PHONE_LABEL = '+44 7359 969266'
export const EMAIL = 'support@aibridgesolutions.co.uk'
export const EMAIL_HREF = `mailto:${EMAIL}`

export const HOURS = 'Enquiries: Mon – Fri, 09:00 – 18:00'
export const HOURS_NOTE = '24/7 monitoring for managed security clients'

// Questions buyers ask before they enquire. Shown on the services page and published as
// FAQPage structured data, so the visible text and the markup can never drift apart.
export const GENERAL_FAQS = [
  {
    q: 'How much does an AI project cost?',
    a: "It depends on the scope, so we don't publish a one-size-fits-all price. The initial conversation is free and without obligation. After it you receive a clear proposal with the cost set out before any work begins. Starting with a single workflow keeps the first project small.",
  },
  {
    q: 'How long does it take?',
    a: 'It depends on the size of the job: automating one well-defined process is far quicker than building a bespoke platform. We agree a timeline with you before starting and deliver in phases, so you see working results early rather than waiting for one big launch.',
  },
  {
    q: 'Is our data kept private?',
    a: 'Yes. Where a project calls for it, we deploy AI on private, isolated cloud environments on AWS or Microsoft Azure, with data stored and processed in UK/EU regions. We explain exactly where your data will go before anything is built.',
  },
  {
    q: "What if AI isn't the right fit for our business?",
    a: "Then we will say so. Not every problem needs AI, and the free initial conversation exists to find that out before you spend anything.",
  },
  {
    q: 'Do we need technical staff to work with you?',
    a: 'No. We explain options in plain English, handle the technical work, and train your team to use what we build.',
  },
  {
    q: 'Do you only work with businesses near Northamptonshire?',
    a: 'No. We are based in Burton Latimer, Northamptonshire, and work with small and medium businesses across the UK, remotely or in person.',
  },
]
