import type { IconName } from './components/Icon'

const icon = (name: IconName): IconName => name

export type Lang = 'en' | 'fa'

/**
 * Contact details are placeholders until real YASIN contact data is supplied.
 * Replace `email` (and `url`) below — nothing else needs to change.
 */
export const contact = {
  email: 'hello@yasin.com',
  phone: '',
}

const en = {
  meta: {
    title: 'YASIN',
    langName: 'English',
    langShort: 'EN',
    dir: 'ltr',
  },
  nav: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Ecosystem', href: '#ecosystem' },
      { label: 'Solutions', href: '#solutions' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
    cta: 'Let’s Collaborate',
  },
  ui: {
    skip: 'Skip to content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    close: 'Close',
    backToTop: 'Back to top',
    switchLang: 'Switch language',
    more: 'Explore more',
    less: 'Show less',
  },
  hero: {
    eyebrow: 'Business & Technology Ecosystem',
    line1: 'Connecting Industry,',
    line2: 'Technology & Opportunity.',
    lead: 'YASIN brings together industrial capabilities, innovative technologies, investment opportunities, and digital solutions to create meaningful business growth.',
    primary: { label: 'Explore Our Ecosystem', href: '#ecosystem' },
    secondary: { label: 'Discover YASIN', href: '#about' },
    scroll: 'Scroll to explore',
  },
  highlights: {
    items: [
      {
        kicker: 'One ecosystem',
        title: 'Business Ecosystem',
        text: 'Industry, investment, software and commercial development operating as one connected structure.',
        icon: icon('network'),
      },
      {
        kicker: 'Industrial grade',
        title: 'Industrial Solutions',
        text: 'Machinery, CNC technology and advanced manufacturing, delivered with engineering discipline.',
        icon: icon('gear'),
      },
      {
        kicker: 'Software native',
        title: 'Technology & Innovation',
        text: 'Digital products, automation and enterprise platforms built for real operations.',
        icon: icon('chip'),
      },
    ],
  },
  about: {
    eyebrow: 'About YASIN',
    line1: 'More Than A Company.',
    line2: 'An Ecosystem.',
    body: 'YASIN operates at the intersection of industry, technology, investment, and innovation. By connecting capabilities and opportunities, we develop solutions that contribute to sustainable business growth.',
    body2:
      'Our work is about building practical connections — between a production line and its software, between capital and a project, between industrial capability and a new market.',
    pillars: [
      { title: 'Industry', text: 'Machinery, manufacturing and technical capability.' },
      { title: 'Investment', text: 'Capital, projects and long-term development.' },
      { title: 'Technology', text: 'Software, automation and digital platforms.' },
      { title: 'Innovation', text: 'New models for growth and partnership.' },
    ],
    cta: 'Discover Our Vision',
  },
  ecosystem: {
    eyebrow: 'Our Ecosystem',
    title: 'Four Disciplines. One Shared Logic.',
    lead: 'Each part of YASIN stands on its own. The real value appears where they meet.',
    items: [
      {
        number: '01',
        title: 'Industrial Solutions',
        tag: 'Machinery · CNC · Manufacturing',
        text: 'Advanced industrial machinery, CNC technologies, manufacturing capabilities, and engineering solutions.',
        icon: icon('gear'),
        points: [
          'Equipment assessment built around real production requirements',
          'Integration of machinery into existing production lines',
          'Technical support and capability development for operating teams',
          'Engineering advisory focused on throughput and reliability',
        ],
      },
      {
        number: '02',
        title: 'Investment & Development',
        tag: 'Capital · Projects · Growth',
        text: 'Project financing, investment opportunities, and industrial project development.',
        icon: icon('chart'),
        points: [
          'Definition and early evaluation of industrial projects',
          'Alignment of financing with technical requirements',
          'Development roadmaps built on realistic timelines',
          'Partnership structures with shared commercial incentives',
        ],
      },
      {
        number: '03',
        title: 'Software & Technology',
        tag: 'Software · Automation · Data',
        text: 'Custom software, digital products, automation, and enterprise technology solutions.',
        icon: icon('chip'),
        points: [
          'Operational software shaped around existing workflows',
          'Automation across production, sales and finance systems',
          'Data platforms that turn operations into decisions',
          'Long-term development and maintenance of the product',
        ],
      },
      {
        number: '04',
        title: 'Business & Innovation',
        tag: 'Partnerships · Markets · Strategy',
        text: 'Strategic partnerships, commercial development, and connecting businesses with new opportunities.',
        icon: icon('bridge'),
        points: [
          'Partnership models between industrial and technology partners',
          'Support for entering new markets with industrial products',
          'Commercial networks and distribution development',
          'Identification of growth opportunities in emerging markets',
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Our Approach',
    title: 'How We Create Value',
    lead: 'A clear path from the first signal of opportunity to durable, measurable value.',
    items: [
      {
        title: 'Identify Opportunities',
        text: 'We begin with a careful reading of the market, the capability, and the gap between them.',
        icon: icon('search'),
      },
      {
        title: 'Analyze Requirements',
        text: 'Technical, commercial and financial realities are mapped before anything is promised.',
        icon: icon('layers'),
      },
      {
        title: 'Develop Strategies',
        text: 'A focused plan that connects industrial capability with a credible commercial path.',
        icon: icon('compass'),
      },
      {
        title: 'Connect Resources',
        text: 'Machinery, capital, engineering and software brought together around one objective.',
        icon: icon('link'),
      },
      {
        title: 'Execute Solutions',
        text: 'Delivery with clear ownership — from machine installation to platform rollout.',
        icon: icon('play'),
      },
      {
        title: 'Create Long-Term Value',
        text: 'Systems that keep producing value long after the first project is complete.',
        icon: icon('trend'),
      },
    ],
  },
  network: {
    eyebrow: 'Connected Model',
    title: 'One Network. Four Directions.',
    lead: 'Industry, capital, software and commercial development reinforce each other through a single point of coordination.',
    center: 'YASIN',
    centerSub: 'Ecosystem core',
    note: 'YASIN acts as the connective layer — aligning capability with opportunity.',
    nodes: [
      { title: 'Industry', text: 'Machinery & manufacturing', icon: icon('gear') },
      { title: 'Investment', text: 'Capital & project development', icon: icon('chart') },
      { title: 'Technology', text: 'Software & automation', icon: icon('chip') },
      { title: 'Business', text: 'Partnerships & markets', icon: icon('bridge') },
    ],
  },
  projects: {
    eyebrow: 'Projects & Opportunities',
    title: 'Where Capability Becomes Work.',
    lead: 'The areas where YASIN’s ecosystem comes together in practical form.',
    tag: 'Focus area',
    explore: 'Explore',
    dialogLabel: 'Project focus',
    discuss: 'Discuss this focus',
    footnote:
      'Project case studies are published as each engagement is documented and approved for release.',
    items: [
      {
        category: 'Industrial Technology',
        title: 'Advanced Manufacturing Enablement',
        text: 'Connecting CNC machinery, production capability and engineering know-how into operational industrial systems.',
        overview:
          'A focus on the industrial core: selecting the right machinery, integrating it into real production environments, and building the technical capability to run it well.',
        points: [
          'Equipment assessment against real production requirements',
          'Integration of machinery into existing production lines',
          'Technical support and capability development for operating teams',
        ],
      },
      {
        category: 'Investment & Development',
        title: 'Industrial Project Development',
        text: 'Structuring projects that connect capital, industrial capability and long-term commercial value.',
        overview:
          'Development work at the intersection of finance and industry — where an opportunity is defined, evaluated and shaped into something that can be built.',
        points: [
          'Project definition and feasibility groundwork',
          'Alignment of financing with industrial requirements',
          'Development roadmaps built around realistic timelines',
        ],
      },
      {
        category: 'Software & Digital',
        title: 'Enterprise Digital Platforms',
        text: 'Custom software, automation and data platforms designed around the way industrial businesses actually operate.',
        overview:
          'Technology built for operations rather than demonstrations: software, automation and data that fit the way a business already works.',
        points: [
          'Operational software shaped around existing workflows',
          'Automation between production, sales and finance systems',
          'Dashboards that turn operational data into decisions',
        ],
      },
      {
        category: 'Business Development',
        title: 'Commercial Partnership Networks',
        text: 'Building the commercial bridges between manufacturers, investors, technologists and new markets.',
        overview:
          'The commercial layer of the ecosystem — bringing the right partners together and giving industrial capability a route to new markets.',
        points: [
          'Partnership models between industrial and technology partners',
          'Market entry support for industrial products',
          'Long-term commercial structures with shared incentives',
        ],
      },
    ],
  },
  cta: {
    eyebrow: 'Partnership',
    title: 'Let’s Build What’s Next.',
    text: 'Have an opportunity, a project, or an idea worth developing? Let’s explore how we can create value together.',
    primary: 'Start a Conversation',
    copyLabel: 'Copy email address',
    copied: 'Copied',
    direct: 'Or write to us directly',
  },
  footer: {
    tagline:
      'A business and technology ecosystem connecting industry, investment, software and commercial development.',
    columns: {
      menu: 'Navigate',
      areas: 'Business Areas',
      contact: 'Contact',
    },
    areas: ['Industrial Solutions', 'Investment & Development', 'Software & Technology', 'Business & Innovation'],
    contactNote: 'For partnership and project enquiries.',
    rights: '© 2026 YASIN. All rights reserved.',
  },
}

export type Content = typeof en

const fa: Content = {
  meta: {
    title: 'یاسین',
    langName: 'فارسی',
    langShort: 'FA',
    dir: 'rtl',
  },
  nav: {
    links: [
      { label: 'خانه', href: '#home' },
      { label: 'درباره', href: '#about' },
      { label: 'اکوسیستم', href: '#ecosystem' },
      { label: 'راهکارها', href: '#solutions' },
      { label: 'پروژه‌ها', href: '#projects' },
      { label: 'تماس', href: '#contact' },
    ],
    cta: 'بیایید همکاری کنیم',
  },
  ui: {
    skip: 'پرش به محتوا',
    menuOpen: 'باز کردن منو',
    menuClose: 'بستن منو',
    close: 'بستن',
    backToTop: 'بازگشت به بالا',
    switchLang: 'تغییر زبان',
    more: 'بیشتر بدانید',
    less: 'بستن',
  },
  hero: {
    eyebrow: 'اکوسیستم کسب‌وکار و فناوری',
    line1: 'پیوند صنعت،',
    line2: 'فناوری و فرصت.',
    lead: 'یاسین توانمندی‌های صنعتی، فناوری‌های نوین، فرصت‌های سرمایه‌گذاری و راهکارهای دیجیتال را کنار هم می‌آورد تا رشد پایدار و معنادار کسب‌وکار شکل بگیرد.',
    primary: { label: 'کاوش اکوسیستم', href: '#ecosystem' },
    secondary: { label: 'آشنایی با یاسین', href: '#about' },
    scroll: 'برای دیدن ادامه اسکرول کنید',
  },
  highlights: {
    items: [
      {
        kicker: 'یک اکوسیستم',
        title: 'اکوسیستم کسب‌وکار',
        text: 'صنعت، سرمایه‌گذاری، نرم‌افزار و توسعه تجاری در یک ساختار به‌هم‌پیوسته.',
        icon: icon('network'),
      },
      {
        kicker: 'در مقیاس صنعتی',
        title: 'راهکارهای صنعتی',
        text: 'ماشین‌آلات، فناوری CNC و تولید پیشرفته با انضباط مهندسی.',
        icon: icon('gear'),
      },
      {
        kicker: 'نرم‌افزارمحور',
        title: 'فناوری و نوآوری',
        text: 'محصولات دیجیتال، اتوماسیون و پلتفرم‌های سازمانی برای عملیات واقعی.',
        icon: icon('chip'),
      },
    ],
  },
  about: {
    eyebrow: 'درباره یاسین',
    line1: 'بیش از یک شرکت.',
    line2: 'یک اکوسیستم.',
    body: 'یاسین در تلاقی صنعت، فناوری، سرمایه‌گذاری و نوآوری فعالیت می‌کند. با پیوند دادن توانمندی‌ها و فرصت‌ها، راهکارهایی توسعه می‌دهیم که به رشد پایدار کسب‌وکار کمک می‌کند.',
    body2:
      'تمرکز ما بر ساختن پیوندهای عملی است: میان خط تولید و نرم‌افزار، میان سرمایه و پروژه، و میان توان صنعتی و بازارهای تازه.',
    pillars: [
      { title: 'صنعت', text: 'ماشین‌آلات، تولید و توان فنی.' },
      { title: 'سرمایه‌گذاری', text: 'سرمایه، پروژه و توسعه بلندمدت.' },
      { title: 'فناوری', text: 'نرم‌افزار، اتوماسیون و پلتفرم‌های دیجیتال.' },
      { title: 'نوآوری', text: 'الگوهای تازه برای رشد و شراکت.' },
    ],
    cta: 'دیدن چشم‌انداز ما',
  },
  ecosystem: {
    eyebrow: 'اکوسیستم ما',
    title: 'چهار تخصص. یک منطق مشترک.',
    lead: 'هر بخش یاسین به‌تنهایی ارزش دارد؛ ارزش واقعی اما در تلاقی آن‌ها شکل می‌گیرد.',
    items: [
      {
        number: '۰۱',
        title: 'راهکارهای صنعتی',
        tag: 'ماشین‌آلات · CNC · تولید',
        text: 'ماشین‌آلات صنعتی، فناوری‌های CNC، توان تولید و راهکارهای مهندسی.',
        icon: icon('gear'),
        points: [
          'ارزیابی و انتخاب تجهیزات بر پایه نیاز واقعی تولید',
          'یکپارچه‌سازی ماشین‌آلات در خط تولید موجود',
          'پشتیبانی فنی و توسعه توان تیم‌های بهره‌برداری',
          'مشاوره مهندسی با تمرکز بر بهره‌وری و پایداری',
        ],
      },
      {
        number: '۰۲',
        title: 'سرمایه‌گذاری و توسعه',
        tag: 'سرمایه · پروژه · رشد',
        text: 'تأمین مالی پروژه، فرصت‌های سرمایه‌گذاری و توسعه پروژه‌های صنعتی.',
        icon: icon('chart'),
        points: [
          'تعریف و ارزیابی اولیه پروژه‌های صنعتی',
          'هم‌راستاسازی منابع مالی با نیازهای فنی',
          'نقشه‌راهی توسعه با زمان‌بندی واقع‌بینانه',
          'ساختارهای مشارکت با منافع مشترک',
        ],
      },
      {
        number: '۰۳',
        title: 'نرم‌افزار و فناوری',
        tag: 'نرم‌افزار · اتوماسیون · داده',
        text: 'نرم‌افزار سفارشی، محصولات دیجیتال، اتوماسیون و راهکارهای سازمانی.',
        icon: icon('chip'),
        points: [
          'نرم‌افزار عملیاتی متناسب با جریان کار موجود',
          'اتوماسیون میان تولید، فروش و مالی',
          'پلتفرم داده برای تبدیل عملیات به تصمیم',
          'توسعه و نگهداری بلندمدت محصول',
        ],
      },
      {
        number: '۰۴',
        title: 'کسب‌وکار و نوآوری',
        tag: 'شراکت · بازار · راهبرد',
        text: 'شراکت‌های راهبردی، توسعه تجاری و پیوند کسب‌وکارها با فرصت‌های تازه.',
        icon: icon('bridge'),
        points: [
          'طراحی مدل‌های شراکت میان صنعت و فناوری',
          'پشتیبانی از ورود محصولات صنعتی به بازار',
          'توسعه شبکه‌های تجاری و توزیع',
          'شناسایی فرصت‌های رشد در بازارهای تازه',
        ],
      },
    ],
  },
  process: {
    eyebrow: 'رویکرد ما',
    title: 'چگونه ارزش می‌سازیم',
    lead: 'مسیری روشن از نخستین نشانه فرصت تا ارزشی پایدار و قابل اندازه‌گیری.',
    items: [
      {
        title: 'شناسایی فرصت‌ها',
        text: 'با شناخت دقیق بازار، توانمندی و فاصله میان آن‌ها آغاز می‌کنیم.',
        icon: icon('search'),
      },
      {
        title: 'تحلیل نیازها',
        text: 'واقعیت‌های فنی، تجاری و مالی پیش از هر تعهدی روشن می‌شود.',
        icon: icon('layers'),
      },
      {
        title: 'تدوین راهبرد',
        text: 'برنامه‌ای متمرکز که توان صنعتی را به مسیری تجاری متصل می‌کند.',
        icon: icon('compass'),
      },
      {
        title: 'پیوند منابع',
        text: 'ماشین‌آلات، سرمایه، مهندسی و نرم‌افزار حول یک هدف گرد هم می‌آیند.',
        icon: icon('link'),
      },
      {
        title: 'اجرای راهکار',
        text: 'اجرا با مسئولیت روشن؛ از نصب تجهیزات تا استقرار پلتفرم.',
        icon: icon('play'),
      },
      {
        title: 'خلق ارزش بلندمدت',
        text: 'سیستم‌هایی که پس از پایان پروژه نیز ارزش تولید می‌کنند.',
        icon: icon('trend'),
      },
    ],
  },
  network: {
    eyebrow: 'مدل به‌هم‌پیوسته',
    title: 'یک شبکه. چهار جهت.',
    lead: 'صنعت، سرمایه، نرم‌افزار و توسعه تجاری از طریق یک نقطه هماهنگی، یکدیگر را تقویت می‌کنند.',
    center: 'YASIN',
    centerSub: 'هسته اکوسیستم',
    note: 'یاسین لایه پیوند است؛ هم‌سویی توانمندی با فرصت.',
    nodes: [
      { title: 'صنعت', text: 'ماشین‌آلات و تولید', icon: icon('gear') },
      { title: 'سرمایه‌گذاری', text: 'سرمایه و توسعه پروژه', icon: icon('chart') },
      { title: 'فناوری', text: 'نرم‌افزار و اتوماسیون', icon: icon('chip') },
      { title: 'کسب‌وکار', text: 'شراکت و بازار', icon: icon('bridge') },
    ],
  },
  projects: {
    eyebrow: 'پروژه‌ها و فرصت‌ها',
    title: 'جایی که توانمندی به کار تبدیل می‌شود.',
    lead: 'حوزه‌هایی که اکوسیستم یاسین در آن‌ها به شکل عملی به هم می‌رسد.',
    tag: 'حوزه تمرکز',
    explore: 'مشاهده',
    dialogLabel: 'حوزه تمرکز پروژه',
    discuss: 'گفت‌وگو درباره این حوزه',
    footnote: 'مطالعات موردی پروژه‌ها پس از مستندسازی و تأیید انتشار، به‌تدریج اضافه می‌شود.',
    items: [
      {
        category: 'فناوری صنعتی',
        title: 'توانمندسازی تولید پیشرفته',
        text: 'پیوند ماشین‌آلات CNC، توان تولید و دانش مهندسی در قالب سیستم‌های صنعتی عملیاتی.',
        overview:
          'تمرکز بر هسته صنعتی: انتخاب تجهیزات مناسب، یکپارچه‌سازی آن در محیط واقعی تولید و ساختن توان فنی برای بهره‌برداری درست.',
        points: [
          'ارزیابی تجهیزات بر پایه نیاز واقعی تولید',
          'یکپارچه‌سازی ماشین‌آلات در خط تولید موجود',
          'پشتیبانی فنی و توسعه توان تیم‌های عملیاتی',
        ],
      },
      {
        category: 'سرمایه‌گذاری و توسعه',
        title: 'توسعه پروژه‌های صنعتی',
        text: 'ساختاردهی پروژه‌هایی که سرمایه، توان صنعتی و ارزش تجاری بلندمدت را به هم متصل می‌کند.',
        overview:
          'کار توسعه در تلاقی مالی و صنعت؛ جایی که یک فرصت تعریف، ارزیابی و به چیزی قابل اجرا تبدیل می‌شود.',
        points: [
          'تعریف پروژه و بررسی‌های اولیه امکان‌سنجی',
          'هم‌راستاسازی تأمین مالی با نیازهای صنعتی',
          'نقشه‌راهی توسعه با زمان‌بندی واقع‌بینانه',
        ],
      },
      {
        category: 'نرم‌افزار و دیجیتال',
        title: 'پلتفرم‌های دیجیتال سازمانی',
        text: 'نرم‌افزار سفارشی، اتوماسیون و پلتفرم‌های داده، متناسب با شیوه واقعی کار کسب‌وکارهای صنعتی.',
        overview:
          'فناوری برای عملیات، نه برای نمایش: نرم‌افزار، اتوماسیون و داده‌ای که با شیوه کار فعلی کسب‌وکار هماهنگ است.',
        points: [
          'نرم‌افزار عملیاتی متناسب با جریان کار موجود',
          'اتوماسیون میان تولید، فروش و مالی',
          'داشبوردهایی که داده عملیاتی را به تصمیم تبدیل می‌کنند',
        ],
      },
      {
        category: 'توسعه کسب‌وکار',
        title: 'شبکه‌های شراکت تجاری',
        text: 'ساختن پل‌های تجاری میان تولیدکنندگان، سرمایه‌گذاران، فعالان فناوری و بازارهای تازه.',
        overview:
          'لایه تجاری اکوسیستم؛ کنار هم آوردن شرکای مناسب و گشودن مسیری از توان صنعتی به بازارهای تازه.',
        points: [
          'مدل‌های شراکت میان شرکای صنعتی و فناوری',
          'پشتیبانی از ورود محصولات صنعتی به بازار',
          'ساختارهای تجاری بلندمدت با منافع مشترک',
        ],
      },
    ],
  },
  cta: {
    eyebrow: 'همکاری',
    title: 'بیایید آینده را بسازیم.',
    text: 'فرصت، پروژه یا ایده‌ای دارید که ارزش توسعه دارد؟ بیایید بررسی کنیم چگونه می‌توانیم با هم ارزش بسازیم.',
    primary: 'آغاز گفت‌وگو',
    copyLabel: 'کپی نشانی ایمیل',
    copied: 'کپی شد',
    direct: 'یا مستقیم برای ما بنویسید',
  },
  footer: {
    tagline:
      'اکوسیستمی از کسب‌وکار و فناوری که صنعت، سرمایه‌گذاری، نرم‌افزار و توسعه تجاری را به هم پیوند می‌دهد.',
    columns: {
      menu: 'مسیرها',
      areas: 'حوزه‌های کسب‌وکار',
      contact: 'تماس',
    },
    areas: ['راهکارهای صنعتی', 'سرمایه‌گذاری و توسعه', 'نرم‌افزار و فناوری', 'کسب‌وکار و نوآوری'],
    contactNote: 'برای پیشنهاد همکاری و گفت‌وگو درباره پروژه‌ها.',
    rights: '© ۲۰۲۶ یاسین. تمامی حقوق محفوظ است.',
  },
}

export const content: Record<Lang, Content> = { en, fa }
