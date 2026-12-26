export type BlogBlock = { type: 'heading' | 'paragraph'; text: string }

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  author: string
  image: string
  blocks: BlogBlock[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'clean-water-appalachia-milestone',
    title: 'Five Rural Communities in Appalachia Now Have Clean Water',
    excerpt: "After nine months of drilling, piping and training, our Clean Water campaign has reached its first major milestone.",
    category: 'Impact',
    date: '2026-11-18',
    readTime: '4 min read',
    author: 'Sarah Mitchell',
    image: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1200&q=80',
    blocks: [
      { type: 'paragraph', text: 'When we launched the Clean Water for Rural Appalachia campaign, the goal was simple and ambitious: bring safe, reliable water to five communities that had gone without it for decades.' },
      { type: 'heading', text: 'What the funding built' },
      { type: 'paragraph', text: 'Donations from 214 supporters funded two new wells, 6.4 kilometres of distribution piping and a community filtration unit. Local technicians were trained to maintain every system, so the infrastructure is owned and sustained by the people who use it.' },
      { type: 'paragraph', text: 'The impact is immediate. Families who once walked over an hour each way to collect water now have it at a tap outside their homes. School attendance in the area has already risen, because children are no longer spending their mornings fetching water.' },
      { type: 'heading', text: 'What comes next' },
      { type: 'paragraph', text: 'Three more communities are on the waitlist. With the remaining funds we will extend the distribution network and add a second filtration unit before the next dry season.' },
      { type: 'paragraph', text: 'Thank you to everyone who made this possible. Every donation, whatever its size, became a pipe, a pump or a litre of safe water.' },
    ],
  },
  {
    slug: 'how-we-verify-charity-partners',
    title: 'How We Verify Every Charity Partner',
    excerpt: 'Trust is not a marketing word here. Here is the four-step process every partner goes through before a single campaign appears on Kindora.',
    category: 'Transparency',
    date: '2026-11-02',
    readTime: '6 min read',
    author: 'Michael Brandt',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80',
    blocks: [
      { type: 'paragraph', text: 'Anyone can claim to be a charity. Our job is to make sure that when you give on Kindora, your money reaches a legitimate organisation doing real work. That is why no campaign goes live until it passes four checks.' },
      { type: 'heading', text: '1. Legal registration' },
      { type: 'paragraph', text: 'We confirm the organisation is registered in its jurisdiction — a 501(c)(3) in the United States or a recognised non-profit in Germany — and that its registration is current.' },
      { type: 'heading', text: '2. Financial health' },
      { type: 'paragraph', text: 'We review filed accounts and, where available, audited statements. Organisations spending an unreasonable share on overhead are declined or asked to explain.' },
      { type: 'heading', text: '3. Programme evidence' },
      { type: 'paragraph', text: 'Partners document what they actually do: photographs, receipts, field reports and outcomes. Claims without evidence do not move forward.' },
      { type: 'heading', text: '4. Ongoing review' },
      { type: 'paragraph', text: 'Verification is not a one-off. Active partners are re-checked annually, and any partner that fails a review is suspended while we investigate.' },
      { type: 'paragraph', text: 'If you ever have a question about a specific campaign, email our team and we will show you the evidence behind it.' },
    ],
  },
  {
    slug: 'girls-education-500-scholarships',
    title: '500 Girls Back in School: The Education Fund in Numbers',
    excerpt: "The Girls' Education Fund set out to keep 500 students in school. Here is exactly how the money was spent.",
    category: 'Education',
    date: '2026-10-21',
    readTime: '5 min read',
    author: 'Daniel Fischer',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80',
    blocks: [
      { type: 'paragraph', text: "Education is one of the most reliable ways to break the cycle of poverty. The Girls' Education Fund exists to remove the barriers — fees, materials and distance — that keep girls out of the classroom." },
      { type: 'heading', text: 'Where the money went' },
      { type: 'paragraph', text: 'Of every dollar raised, 88 cents went directly to scholarships and learning materials. Twelve cents covered administration and reporting, kept deliberately low by our volunteer-led model.' },
      { type: 'paragraph', text: 'The fund has now provided 500 scholarships, 3,200 textbooks and 240 bicycles that shorten the journey to school for students in remote areas.' },
      { type: 'heading', text: 'What the numbers hide' },
      { type: 'paragraph', text: 'Behind each scholarship is a person. One recipient, now in her final year, told us she was the first in her family to stay in school past the age of twelve. That is the outcome we measure ourselves against.' },
      { type: 'paragraph', text: 'The next phase of the fund will follow these students through to graduation and into further study or work.' },
    ],
  },
  {
    slug: 'donating-safely-online',
    title: 'Donating Safely Online: A Simple Guide',
    excerpt: 'A few simple checks protect you and make sure your generosity reaches the right place. Here is what to look for.',
    category: 'Guides',
    date: '2026-10-08',
    readTime: '3 min read',
    author: 'Rachel Nguyen',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80',
    blocks: [
      { type: 'paragraph', text: 'Online giving is fast and convenient, but it is worth taking a moment to give safely. The good news is that a few simple habits protect both you and the causes you care about.' },
      { type: 'heading', text: 'Check the padlock' },
      { type: 'paragraph', text: 'Always make sure the page you enter your card details on uses HTTPS — the padlock in your browser. On Kindora, all payments are processed by Stripe and your card details never touch our servers.' },
      { type: 'heading', text: 'Look for verification' },
      { type: 'paragraph', text: 'Reputable platforms verify the organisations they list. On every Kindora campaign you can see the partner behind it and how funds are used.' },
      { type: 'heading', text: 'Keep your receipt' },
      { type: 'paragraph', text: 'A receipt is your proof of donation and, in many cases, the document you need for a tax deduction. We email one automatically after every gift.' },
      { type: 'paragraph', text: 'If something ever feels off, stop and contact the platform directly before entering any payment information.' },
    ],
  },
  {
    slug: 'maternal-health-clinic-bavaria-opens',
    title: 'A New Maternal Health Clinic Opens in Bavaria',
    excerpt: 'Equipment funded through Kindora is now helping a rural clinic safely deliver babies for an entire region.',
    category: 'Healthcare',
    date: '2026-09-25',
    readTime: '4 min read',
    author: 'Daniel Fischer',
    image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=1200&q=80',
    blocks: [
      { type: 'paragraph', text: 'In rural Bavaria, expectant mothers once faced a long and often risky journey to the nearest maternity ward. That changed this month with the opening of a fully equipped maternal health clinic.' },
      { type: 'heading', text: 'What your donations provided' },
      { type: 'paragraph', text: 'Funds raised through the Maternal Health Clinic campaign equipped delivery rooms, a prenatal screening unit and a neonatal care space. The clinic is staffed by a permanent team of midwives and visiting physicians.' },
      { type: 'paragraph', text: 'In its first weeks of operation the clinic has already supported dozens of safe deliveries and hundreds of prenatal appointments.' },
      { type: 'heading', text: 'A model to repeat' },
      { type: 'paragraph', text: 'This clinic is a proof of concept. Its model — modest equipment, strong local staffing, close integration with existing health services — can be repeated in other underserved regions.' },
    ],
  },
  {
    slug: 'tax-deductions-for-donors-us-germany',
    title: 'Tax Deductions for Donors: US and Germany Explained',
    excerpt: 'Giving feels good, and in many cases it is also tax-advantageous. Here is a plain-English overview for both countries.',
    category: 'Guides',
    date: '2026-09-11',
    readTime: '7 min read',
    author: 'Michael Brandt',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    blocks: [
      { type: 'paragraph', text: 'Many donors do not realise that their generosity may reduce their tax bill. The rules differ between the United States and Germany, so here is a short overview of each. This is general information, not tax advice.' },
      { type: 'heading', text: 'United States' },
      { type: 'paragraph', text: 'Donations to qualifying 501(c)(3) organisations are generally tax-deductible if you itemise your deductions. Keep your receipts, and remember that the deduction only helps if your total itemised deductions exceed the standard deduction.' },
      { type: 'heading', text: 'Germany' },
      { type: 'paragraph', text: 'In Germany, donations to recognised non-profits are deductible as Sonderausgaben. For smaller amounts, a simplified bank statement (Zuwendungsbestätigung) may suffice; larger donations require a formal donation receipt.' },
      { type: 'heading', text: 'Always keep records' },
      { type: 'paragraph', text: 'Whichever country you are in, the key is documentation. Kindora issues a receipt for every donation automatically, so you always have the record you need.' },
      { type: 'paragraph', text: 'For advice specific to your situation, speak with a qualified tax professional.' },
    ],
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug)
}

export function formatPostDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
