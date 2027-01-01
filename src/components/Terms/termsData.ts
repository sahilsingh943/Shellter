import type { Section } from '../Docs/guides'

export const termsCopy = {
  title: 'One deal, two halves',
  description: 'You promise us a few things, and we promise you a few. Each of yours has one of ours next to it.',
  you: 'You',
  youNote: 'What we ask of you',
  shellter: 'Shellter',
  shellterNote: 'What you get from us',
  seal: 'SHELLTER TERMS · 1 JANUARY 2027 ·',
  terms: 'The full terms',
  termsIntro: 'Written in plain words. The two halves above are a summary, and this text is what counts. Last changed on 1 January 2027.',
  ask: 'Ask about the terms',
}

/** Each row faces the other half, so keep the two about the same subject. */
export const promises = [
  { you: ['Give your own details', 'Your real email, not someone else’s.'], shellter: ['Ask only for what we need', 'And show you all of it on the privacy page.'] },
  { you: ['Keep your password to yourself', 'Tell us if someone else gets in.'], shellter: ['Never read your password', 'We store it only in scrambled form.'] },
  { you: ['Do no harm here', 'No attacks, no fraud, nothing illegal.'], shellter: ['Tell you why', 'If we have to close your account, we say what for.'] },
  { you: ['Expect unfinished things', 'Shellter is still being built.'], shellter: ['Say what is real', 'We mark what works and what is a preview.'] },
  { you: ['Leave when you like', 'You owe us nothing.'], shellter: ['Charge nothing by surprise', 'It is free today. We ask before that changes.'] },
] as const

/** Keep in step with what the site does; change the date in `seal` and `termsIntro` with the text. */
export const terms: readonly Section[] = [
  {
    heading: 'About these terms',
    text: [
      'These terms are an agreement between you and Shellter. “We” means Shellter.',
      'You agree to them when you create an account or use this website. If you do not agree, please do not use it.',
      'How we handle your data is in the privacy policy, linked at the bottom of most pages.',
    ],
  },
  {
    heading: 'What Shellter is today',
    text: [
      'We are still building Shellter. No real Windows, macOS or Linux runs in our cloud yet.',
      'Plans, prices, sizes and regions on this site are examples and can change. Asking for early access is free. It does not promise that you will get it, or when.',
    ],
    rows: [['Part', 'What it is'], ['Accounts, early access requests, support tickets', 'Real, and they work'], ['Windows and macOS demos, Linux terminal', 'Copies made for the web'], ['Dashboard and Shell Store', 'Previews. Nothing is started or installed']],
  },
  {
    heading: 'Your account',
    points: ['Use your own name and an email address that belongs to you.', 'Keep your password to yourself, and do not share the account.', 'Send us a support ticket if you think someone else has used it.', 'You must be old enough to make an agreement where you live. If you are not, a parent or guardian has to agree for you.'],
  },
  {
    heading: 'What you may not do',
    text: ['Please do not:'],
    points: ['Break the law, or harm or deceive other people.', 'Attack the site, overload it, or try to reach data that is not yours.', 'Create accounts or send forms with a program.', 'Pretend to be someone else, or to be Shellter.', 'Send us harmful software, or passwords and card numbers in a ticket.'],
    note: 'Found a security hole? Tell us in a ticket, and do not use it or share it before we have fixed it.',
  },
  {
    heading: 'What it costs',
    text: ['Nothing. You cannot buy anything on Shellter yet, and we never ask for a card. Before anything costs money, we will show you the price and ask you to agree.'],
  },
  {
    heading: 'Demos and previews',
    text: [
      'The Windows and macOS demos are look-alikes. They were not made or approved by Microsoft or Apple, and they are not for real work.',
      'Nothing you make in a demo is saved. The desktops in your dashboard live only in your browser and can disappear. Do not type passwords or private details into a demo.',
    ],
  },
  {
    heading: 'Other companies’ products',
    text: [
      'Windows belongs to Microsoft, macOS belongs to Apple, and the apps in the Shell Store belong to their makers. Shellter is not part of these companies, and they do not sponsor it.',
      'These terms give you no license for any of them. When we link to a download, you get it from its maker, under that maker’s rules. We are not responsible for other websites.',
    ],
  },
  {
    heading: 'What belongs to whom',
    points: ['The Shellter name, logo, texts and drawings belong to us. Please ask before you reuse them.', 'Parts of the site are open source. Their own licenses apply to those parts.', 'What you write to us stays yours. We use it to answer you.', 'If you send us an idea for Shellter, we may use it without paying for it.'],
  },
  {
    heading: 'What we cannot promise',
    text: [
      'We do our best, but we offer this website as it is. It can have faults, be slow or stop for a while, and our guides and articles can contain mistakes. Keep your own copy of anything that matters to you.',
      'As far as the law allows, we are not responsible for losses that come from using this free website or from relying on a demo, a preview or an example.',
      'You may have rights by law that an agreement cannot take away. Nothing here limits those.',
    ],
  },
  {
    heading: 'How it ends',
    text: [
      'You can stop at any time. To have your account deleted, send us a support ticket from its email address.',
      'We can limit or close an account that breaks these terms. We will tell you why, unless the law or someone’s safety prevents it. We can also change or end parts of the site, since it is still being built.',
    ],
  },
  {
    heading: 'When the terms change',
    text: ['We put the new text and its date on this page. The new terms count from that date, not for what happened before. If you do not agree with them, you can stop using Shellter and have your account deleted.'],
  },
]
