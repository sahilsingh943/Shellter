export type CategoryId = 'cloud' | 'systems' | 'hardware' | 'building'

interface Section {
  heading?: string
  text: readonly string[]
  points?: readonly string[]
}

export interface Post {
  /** The address: /blog/<slug>. Do not change it once the article is live. */
  slug: string
  category: CategoryId
  title: string
  summary: string
  /** Year-month-day. */
  date: string
  sections: readonly Section[]
  /** A page of ours to go to next. Only link to pages that work. */
  next: { label: string; href: string }
  sources?: readonly { label: string; href: string }[]
}

/** In the order they are shown. */
export const posts: readonly Post[] = [
  {
    slug: 'what-is-a-cloud-desktop',
    category: 'cloud',
    title: 'What is a cloud desktop?',
    summary: 'A full computer that runs somewhere else and shows up in your browser. Here is how it works, and when it does not.',
    date: '2026-12-30',
    sections: [
      {
        text: [
          'A cloud desktop is a normal computer with a very long screen cable. The processor, the memory and the files sit in a data center. What reaches you is the picture.',
          'You open a browser tab, and there is a desktop in it: windows, folders, a taskbar. You click, and the click travels to the data center. The computer there reacts and sends back a new picture. When the connection is good, this happens fast enough that you stop thinking about it.',
        ],
      },
      {
        heading: 'What your own device still does',
        text: ['Very little. It shows the picture, plays the sound and passes on your keyboard and mouse. That is why an old laptop or a tablet can open a desktop that is much stronger than itself.'],
      },
      {
        heading: 'When it is a good idea',
        text: ['A cloud desktop earns its place when one of these sounds familiar:'],
        points: [
          'You need a system your computer does not run, such as Windows on a Mac.',
          'You need more power now and then, but not every day.',
          'You switch between devices and want the same desktop on each.',
          'You want to try something without touching your main computer.',
        ],
      },
      {
        heading: 'When it is not',
        text: [
          'Without internet, there is no desktop. If you often work on planes or in places with a weak signal, keep your main tools on your own device.',
          'Fast games are also hard. Every movement has to go there and back, and in a quick shooter you feel that. Slower games, office work, code and design are far more forgiving.',
        ],
      },
      {
        heading: 'How it differs from cloud storage',
        text: ['Cloud storage keeps your files somewhere else, but your own computer still opens them. A cloud desktop keeps the whole computer somewhere else. The files, the apps and the work of running them all stay there.'],
      },
    ],
    next: { label: 'Try the Windows 11 demo', href: '/operating-systems/windows/try' },
  },
  {
    slug: 'why-distance-makes-a-desktop-feel-slow',
    category: 'cloud',
    title: 'Why distance makes a desktop feel slow',
    summary: 'Light is fast, but not free. How far away your computer can be before you notice it.',
    date: '2026-12-30',
    sections: [
      {
        text: [
          'When a cloud desktop feels slow, people blame the processor. Often the real cause is distance.',
          'Light in a glass fiber covers about 200,000 kilometers in a second. That sounds like plenty. But your click has to reach the data center and the new picture has to come back, so every 100 kilometers costs about one millisecond. Cables also take detours, and every device on the way adds a little.',
        ],
      },
      {
        heading: 'A real example',
        text: ['Say you are in Mumbai. By our rough estimate, a computer in Delhi answers in about 20 milliseconds. One in Frankfurt needs about 100. Neither number is a measurement, and your own connection adds to both, but the gap between them is real, and no faster processor closes it.'],
      },
      {
        heading: 'What the numbers feel like',
        text: ['There is no hard limit, and people differ. As a rule of thumb:'],
        points: [
          'Under 30 ms: most people cannot tell the desktop is far away.',
          '30 to 80 ms: fine for writing, browsing and code.',
          '80 to 150 ms: usable, but dragging windows feels heavy.',
          'Over 150 ms: you start to wait for the pointer.',
        ],
      },
      {
        heading: 'What you can do',
        text: ['Pick the region closest to where you sit, not to where your company is. If you travel for a long time, think about moving the desktop with you. And use a cable or a strong Wi-Fi signal: a poor home network can add more delay than a thousand kilometers of fiber.'],
      },
      {
        heading: 'Close is not always cheapest',
        text: ['Regions can differ in price, because power and land do. For work that nobody watches, such as a long video export, a far and cheaper region is a fair choice. For a desktop you use with your hands, choose the close one.'],
      },
    ],
    next: { label: 'Compare regions on the map', href: '/infra/regions' },
  },
  {
    slug: 'windows-10-after-the-end-of-support',
    category: 'systems',
    title: 'Still on Windows 10? Your options until 2027',
    summary: 'Regular support ended in October 2025, but security updates go on for those who enroll. What that means for your PC.',
    date: '2026-12-30',
    sections: [
      {
        text: [
          'Microsoft ended regular support for Windows 10 on 14 October 2025. Your PC did not stop that day, and it will not stop now. What stopped was the steady flow of free fixes that every PC got without asking.',
          'There is a bridge. Microsoft offers Extended Security Updates, and in June 2026 it extended the program for private users by a year. Enrolled PCs now get security updates until October 2027.',
        ],
      },
      {
        heading: 'What the extra updates cover',
        text: ['Security fixes, and only those. There are no new features. You also have to enroll: a PC that is not enrolled gets nothing. Look for the enrollment link under Windows Update in Settings, and read the conditions there, because they differ by country and by type of account.'],
      },
      {
        heading: 'Can your PC run Windows 11?',
        text: ['These are Microsoft’s minimum requirements. Its free PC Health Check app tells you whether your PC meets them.'],
        points: [
          'A supported 64-bit processor with at least two cores',
          '4 GB of memory and 64 GB of storage',
          'UEFI firmware with Secure Boot',
          'A TPM 2.0 security chip',
        ],
      },
      {
        heading: 'If it can',
        text: ['Upgrade. It is free from Windows 10, and it is the simplest way to stay safe. Back up your files first.'],
      },
      {
        heading: 'If it cannot',
        text: [
          'You have until October 2027 to decide without a rush. You can enroll and wait. You can install Linux, which runs well on many older PCs. You can replace the PC. Or you can keep it as a screen and run a current Windows somewhere else, which is the idea behind cloud desktops.',
          'What we would not do is keep using a PC without updates for banking and passwords.',
        ],
      },
    ],
    next: { label: 'See every Windows version', href: '/operating-systems/windows' },
    sources: [
      { label: 'Microsoft: Windows 11 specifications', href: 'https://www.microsoft.com/en-us/windows/windows-11-specifications' },
      { label: 'Help Net Security: extra year of Windows 10 updates', href: 'https://www.helpnetsecurity.com/2026/06/26/microsoft-windows-10-free-security-updates-esu-program/' },
      { label: 'Tom’s Hardware: program extended to October 2027', href: 'https://tomshardware.com/software/windows/microsoft-extends-free-windows-10-security-updates-for-a-second-year' },
    ],
  },
  {
    slug: 'windows-macos-or-linux',
    category: 'systems',
    title: 'Windows, macOS or Linux: start with the app',
    summary: 'Forget which one is best. Look at the work you do, and the choice mostly makes itself.',
    date: '2026-12-30',
    sections: [
      {
        text: ['People argue about systems as if they were football clubs. A calmer way to choose is to write down the three apps you cannot work without, and check where they run. That answers the question more often than any comparison.'],
      },
      {
        heading: 'Choose Windows when',
        text: ['Your work depends on software that exists only there. That is common in accounting, engineering and offices with their own older tools. It is also the safest pick for PC games, because most are made for it first.'],
      },
      {
        heading: 'Choose macOS when',
        text: ['You build apps for the iPhone, because Apple’s own tools need a Mac. Or you use apps such as Final Cut Pro and Logic Pro, which Apple makes only for its own devices. Remember that Apple allows macOS only on Apple computers, so this choice also picks your hardware.'],
      },
      {
        heading: 'Choose Linux when',
        text: ['You write software for servers, since most of them run Linux too. Or you have an older computer that still works but no longer gets updates. It is free, and it lets you change almost anything. The price is time: some apps are missing, and now and then you will have to look something up.'],
      },
      {
        heading: 'When any of them will do',
        text: ['If your day is a browser, email, documents and video calls, all three do the job. Pick the one you already know. Many good apps, such as Firefox, LibreOffice, Blender and OBS Studio, run on all of them, so moving later is not as hard as it sounds.'],
      },
      {
        heading: 'You may not have to choose',
        text: ['The usual answer to needing two systems is two computers. We think it should be two tabs. That is the reason we started Shellter.'],
      },
    ],
    next: { label: 'See which apps run where', href: '/shell-store' },
  },
  {
    slug: 'cpu-memory-and-disk-in-plain-words',
    category: 'hardware',
    title: 'CPU, memory and disk in plain words',
    summary: 'Three numbers decide how a computer feels. A kitchen explains all of them.',
    date: '2026-12-30',
    sections: [
      { text: ['Every computer you can buy or rent is described by the same three things. You do not need to be an engineer to read them. Think of a kitchen.'] },
      {
        heading: 'The CPU is the cooks',
        text: [
          'The processor does the work. Its cores are the cooks. Four cooks can prepare four dishes at once, and sixteen can prepare sixteen.',
          'But one dish does not get ready sixteen times faster because sixteen cooks stand around it. Some work splits well, such as exporting a video or building a large program. Other work, such as typing a letter, keeps a single cook half busy.',
        ],
      },
      {
        heading: 'Memory is the worktop',
        text: ['Memory, or RAM, holds what you are using right now: open tabs, open files, running apps. When the worktop is full, the cooks have to put things away and fetch them again. That is the moment a computer starts to stutter, even with a fast processor.'],
      },
      {
        heading: 'The disk is the pantry',
        text: ['The disk keeps everything, also when the power is off. A bigger pantry does not make you cook faster. It only means you can store more. A nearly full one does cause trouble, because the system needs some free space to work.'],
      },
      {
        heading: 'What to change when it is slow',
        text: ['Open Task Manager on Windows, or Activity Monitor on a Mac, while the computer is slow. Then look at what is full:'],
        points: [
          'Memory near its limit: close tabs, or get more memory.',
          'CPU near 100% for minutes: the job is heavy, and more cores may help.',
          'Disk almost full: delete or move files. More cores will not help.',
          'Nothing is full: the cause is likely the network or the app itself.',
        ],
      },
    ],
    next: { label: 'See three sizes side by side', href: '/#how-it-works' },
  },
  {
    slug: 'how-many-cores-do-you-need',
    category: 'hardware',
    title: 'How many cores do you really need?',
    summary: 'Four, eight or sixteen: start small, watch what fills up, and pay for more only when you must.',
    date: '2026-12-30',
    sections: [
      {
        text: ['More cores sound better, and they cost more. For most days, most people need fewer than they think. Here is how we would choose between the three example sizes on this site. They are examples while we build, not final plans.'],
      },
      {
        heading: 'Light: 4 CPU, 8 GB memory',
        text: ['For email, documents, video calls and a handful of tabs. Memory will run out here before the processor does. If you keep forty tabs open, go one step up.'],
      },
      {
        heading: 'Standard: 8 CPU, 16 GB memory',
        text: ['For code, photo editing and long days with many apps open. If you are not sure, start here. It has room for a heavy hour without paying for one all week.'],
      },
      {
        heading: 'Power: 16 CPU, 32 GB memory',
        text: ['For video, 3D and large projects. This is work that splits across cores, so you see the difference on the clock. For writing a letter, it feels the same as Light.'],
      },
      {
        heading: 'Count the hours, not the size',
        text: [
          'With a laptop you buy for your hardest day and carry it on all the others. In the cloud, a size can be a decision for the afternoon. Edit on the small one, export on the big one, then go back.',
          'This only saves money if you stop the desktop when you are done. A strong computer that runs all night with nobody in front of it is the most expensive kind.',
        ],
      },
      {
        heading: 'A word on graphics',
        text: ['Some 3D and video apps lean on the graphics card more than on the processor. Before you pay for more cores, check what the maker of your app recommends.'],
      },
    ],
    next: { label: 'Compare example prices by region', href: '/infra/regions' },
  },
  {
    slug: 'why-we-are-building-shellter',
    category: 'building',
    title: 'Why we are building Shellter',
    summary: 'A computer should be a place you open, not a box you carry, repair and replace.',
    date: '2026-12-30',
    sections: [
      {
        text: [
          'Think about how much of owning a computer has nothing to do with your work. You choose it, set it up, update it, back it up, repair it. A few years later you do it all again, often because one part got too slow.',
          'We think a computer should be a place you open. Your system, your power and your files stay in one spot, and any screen with a browser is the door.',
        ],
      },
      {
        heading: 'The name',
        text: ['Our logo is a shell. The animal inside one never moves out. When it needs more room, it builds a larger chamber and carries on. That is how we want a computer to grow: start small, add power when the work grows, and keep everything where it was.'],
      },
      {
        heading: 'More than one system',
        text: ['We are planning five: Windows, macOS, Linux, and two of our own. Shellter Home is meant for everyday use, and Shellter Pro for heavy work. The job should decide which one you open, not the machine on your desk.'],
      },
      {
        heading: 'What we promise ourselves',
        text: ['A few rules we try to keep while we build:'],
        points: [
          'You choose the system, and can choose again.',
          'You should not pay for a workstation to write a letter.',
          'Your work belongs to you, and each workspace to one person.',
          'If something is not ready, we say so.',
        ],
      },
      {
        heading: 'What is hard',
        text: ['Plenty. Distance adds delay. Licenses for Windows and macOS come with strict rules, and we have not settled either. We would rather write that here than surprise you later.'],
      },
    ],
    next: { label: 'Read more about Shellter', href: '/about' },
  },
  {
    slug: 'what-works-on-shellter-today',
    category: 'building',
    title: 'What works on Shellter today, and what does not',
    summary: 'A plain list of what you can try right now, what is only a preview, and what is still missing.',
    date: '2026-12-30',
    sections: [
      { text: ['Shellter is in development. This site already looks finished in places, so here is the honest list, as of the end of December 2026.'] },
      {
        heading: 'You can use this now',
        text: ['These parts work, and you can try them today:'],
        points: [
          'The Windows 11 and macOS demos. They are copies of the desktops made for the web, not the real systems, and nothing you do in them is saved.',
          'The small terminal on the Linux page. It has its own made-up files and is not a real Linux.',
          'The region map, with estimated delay and example prices.',
          'Accounts, early access requests and support tickets.',
        ],
      },
      {
        heading: 'This is a preview',
        text: [
          'The dashboard shows how you will create, start and stop a desktop. For now, each desktop in it is a picture, and it is remembered only in your browser.',
          'In the Shell Store you can browse apps and collect the ones you like. They do not open yet.',
        ],
      },
      {
        heading: 'This is missing',
        text: ['The main thing: a real system that runs in our cloud and opens in your tab. We also have no final prices, and nothing on this site can be bought. Two questions are open as well: whether a Windows license will be included, and how macOS can be offered within Apple’s rules.'],
      },
      {
        heading: 'How to follow along',
        text: ['Request early access and we will email you when your request is approved. If you find something that is broken or simply untrue, open a support ticket. We would like to know.'],
      },
    ],
    next: { label: 'Get Early Access', href: '/early-access' },
  },
]
