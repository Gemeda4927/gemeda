export const site = {
  url: 'https://gemedatam.com',
  title: 'Gemeda Tamiru | Software Engineer',
  description:
    'Software engineer in Addis Ababa. I build complete products: the Flutter app, the API behind it, the database and the store release.',
}

export const person = {
  name: 'Gemeda Tamiru',
  role: 'Software Engineer',
  company: 'OTech Engineering & Technology Solutions PLC',
  companyUrl: 'https://otech.et/',
  location: 'Addis Ababa, Ethiopia',
  email: 'gemedatam@gmail.com',
  resume: '/Gemeda%20Tamiru.pdf',
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Gemeda4927' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gemeda-tamiru-003411291/' },
  { label: 'Telegram', href: 'https://t.me/Abbaabiyyaa2' },
]

export type Project = {
  title: string
  summary: string
  stack: string[]
  kind: 'mobile' | 'web'
  links: { label: string; href: string }[]
  note?: string
}

export const projects: Project[] = [
  {
    title: 'Learnova',
    summary: 'A learning platform for university freshmen with courses, enrollments, payments and progress.',
    stack: ['Flutter', 'NestJS', 'Spring Boot', 'Next.js'],
    kind: 'mobile',
    links: [
      { label: 'Live site', href: 'https://f-fronted.vercel.app' },
      { label: 'App code', href: 'https://github.com/Gemeda4927/learnova-mobile' },
      { label: 'API code', href: 'https://github.com/Gemeda4927/F-Backend' },
    ],
  },
  {
    title: 'SmartGarage',
    summary: 'Connects car owners with garages: maps, bookings, and separate roles for admins, garages and drivers.',
    stack: ['Next.js', 'Express', 'MongoDB'],
    kind: 'web',
    links: [
      { label: 'Live site', href: 'https://car-garage-system-web.vercel.app' },
      { label: 'Code', href: 'https://github.com/Gemeda4927/car-garage-system-web' },
    ],
  },
  {
    title: 'AgriLink',
    summary: 'My final-year project: farm management, market access and real-time chat for farmers and buyers.',
    stack: ['Flutter', 'BLoC', 'Clean Architecture'],
    kind: 'mobile',
    links: [
      { label: 'Live site', href: 'https://agrilink-seven.vercel.app/' },
      { label: 'App code', href: 'https://github.com/Gemeda4927/Agrilink-mobile' },
    ],
  },
  {
    title: 'E-Edir',
    summary: 'Turns the traditional Edir community fund from paper records into a web platform, with Chapa payments.',
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Chapa'],
    kind: 'web',
    links: [{ label: 'Code', href: 'https://github.com/whiHak/E-Edir' }],
    note: 'University team project',
  },
  {
    title: 'DeboERP Mobile',
    summary: 'Workforce app for organizations: letters, appointments, performance evaluation and attendance.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Zustand'],
    kind: 'mobile',
    links: [],
    note: 'Built at Debo Engineering, private code',
  },
  {
    title: 'Delala',
    summary: 'Marketplace app for property, vehicles and electronics, with role dashboards and Chapa payments.',
    stack: ['Flutter', 'BLoC', 'Node.js', 'MongoDB'],
    kind: 'mobile',
    links: [{ label: 'Code', href: 'https://github.com/Gemeda4927/Delala' }],
    note: 'Built at Eagle Lion Systems',
  },
  {
    title: 'HerdGuard AI',
    summary: 'Predicts drought risk for pastoralists, with maps and location.',
    stack: ['Flutter', 'Firebase'],
    kind: 'mobile',
    links: [{ label: 'Code', href: 'https://github.com/Gemeda4927/herdguard' }],
  },
  {
    title: 'Gurmuu',
    summary: 'Website for a community organization: programs, events, training resources and volunteering.',
    stack: ['Next.js', 'TanStack Query'],
    kind: 'web',
    links: [{ label: 'Code', href: 'https://github.com/Gemeda4927/gurmuu-website' }],
  },
  {
    title: 'C++ Worksheet',
    summary: 'Practice site for C++ students, by topic and difficulty: arrays, functions, structures and pointers.',
    stack: ['React', 'Node.js', 'MongoDB'],
    kind: 'web',
    links: [{ label: 'Live site', href: 'https://abjworksheet.vercel.app' }],
  },
]

export const experience = [
  {
    period: 'Now',
    role: 'Software Engineer',
    company: 'OTech Engineering & Technology Solutions PLC',
    href: 'https://otech.et/',
    text: 'Building and maintaining software products for the company and its clients.',
  },
  {
    period: '2025 to 2026',
    role: 'Mobile Developer',
    company: 'Debo Engineering PLC',
    href: 'https://deboengineering.com/',
    text: 'Built DeboERP Mobile in React Native: letter management, appointment booking, performance evaluation and attendance, connected to a MySQL backend with push notifications.',
  },
  {
    period: '2025',
    role: 'Mobile Development Intern',
    company: 'Eagle Lion Systems',
    href: 'https://www.eaglelionsystems.com/',
    text: 'Built the Delala marketplace app in Flutter with Clean Architecture and BLoC, JWT sign-in and Chapa payments. Documented the REST API in Swagger.',
    proof: {
      label: 'Verify certificate',
      href: 'https://credsverse.com/credentials/f758a319-970e-4979-85c8-9404c5b8afe3',
    },
  },
  {
    period: '2023 to 2025',
    role: 'Teaching Fellow, C++',
    company: 'Jimma Institute of Technology',
    text: 'Mentored more than 200 pre-engineering students, ran weekly labs and wrote interactive exercises.',
  },
  {
    period: '2022 to 2026',
    role: 'BSc in Software Engineering',
    company: 'Jimma University',
    text: 'Graduated in June 2026.',
  },
]

export const recommendation = {
  quote:
    'I have been consistently impressed by Gemeda\u2019s intellectual abilities, dedication, and passion for learning.',
  name: 'Alemisa Endebu, MSc',
  role: 'Software Engineering Program Coordinator, Jimma Institute of Technology',
  href: '/certificate/letter-of-recommendation',
}

export const skills = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'BLoC', 'Riverpod', 'React Native', 'Firebase'] },
  { group: 'Web', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
  { group: 'Backend', items: ['NestJS', 'Express', 'FastAPI', 'Spring Boot', 'REST', 'JWT'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma', 'Redis'] },
  { group: 'Delivery', items: ['Git', 'GitHub Actions', 'Docker', 'Google Play', 'Vercel', 'Render'] },
]
