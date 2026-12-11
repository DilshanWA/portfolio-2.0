'use client'

import { useEffect, useState, type FormEvent } from 'react'
import Image from 'next/image'
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  GraduationCap,
  Mail,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import {
  RiFacebookLine as Facebook,
  RiGithubLine as Github,
  RiLinkedinLine as Linkedin,
} from 'react-icons/ri'
import NavBar from '@/components/NavBar'

const projects = [
  {
    number: '01',
    name: 'USOAPNote',
    image: '/projects/usoapnote.png',
    eyebrow: 'AI healthcare documentation',
    description:
      'A production-ready platform that turns spoken clinical notes into structured SOAP documentation with Whisper and GPT-powered prompt pipelines.',
    stack: ['Next.js', 'FastAPI', 'OpenAI API', 'Whisper', 'Ubuntu VPS'],
  },
  {
    number: '02',
    name: 'CloudPDF',
    image: '/projects/cloudpdf.png',
    eyebrow: 'Document processing platform',
    description:
      'A multi-feature PDF workspace for merging, splitting, compressing, and converting documents through secure, memory-optimized REST APIs.',
    stack: ['Next.js', 'FastAPI', 'PyMuPDF', 'Docker', 'Nginx'],
  },
  {
    number: '03',
    name: 'QuoteFlow',
    image: '/projects/quoteflow.png',
    eyebrow: 'Business operations software',
    description:
      'An invoice and quotation management platform with role-based access, Firebase real-time sync, and a focused responsive interface.',
    stack: ['React.js', 'TypeScript', 'Node.js', 'Firebase', 'Tailwind CSS'],
  },
]

const experience = [
  'Developed and maintained web applications using Next.js and WordPress.',
  'Built and integrated full-stack application features using modern frontend and backend technologies.',
  'Worked with Neon PostgreSQL for database management and application integration.',
  'Deployed web applications and managed production environments.',
  'Utilized AI agents and AI-powered development tools to accelerate application development and automate workflows.',
  'Contributed to website improvements, digital marketing activities, and overall online presence.',
]

const skillGroups = [
  {
    icon: Code2,
    label: 'Languages',
    items: 'Python · JavaScript · TypeScript · C++ · SQL',
  },
  {
    icon: Server,
    label: 'Frameworks & libraries',
    items: 'Next.js · React · React Native · Express · FastAPI · LangChain',
  },
  {
    icon: Database,
    label: 'Data & AI',
    items: 'PostgreSQL · MongoDB · MySQL · Firebase · Supabase · OpenAI API · RAG',
  },
  {
    icon: ShieldCheck,
    label: 'Cloud & security',
    items: 'Docker · Git · Ubuntu VPS · Vercel · AWS · Nginx · CI/CD · JWT · OAuth 2.0 · RBAC',
  },
  {
    icon: BriefcaseBusiness,
    label: 'Engineering',
    items: 'OOP · DSA · REST APIs · MVC · System Design · Jest · Supertest',
  },
]

const education = [
  [
    'BSc (Hons) Software Engineering',
    'The Open University of Sri Lanka ',
    '2023 – Present',
  ],
  ['HND in Cybersecurity (OTHM Level 5)', 'Summerset Campus', '2026 – Present'],
]

const certificates = [
  ['Introduction to Kubernetes', 'Simplilearn', 'May 2026'],
  ['Foundation: Introduction to LangChain — Python', 'LangChain', 'Feb 2026'],
  ['Front End Web Development', 'University of Moratuwa', 'Feb 2024'],
  ['API Testing with Postman', 'Coursera', 'Dec 2023'],
  ['AWS Cloud Technical Essentials', 'Coursera', '2023'],
]

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [contactStatus, setContactStatus] = useState<{
    type: 'idle' | 'sending' | 'success' | 'error'
    message: string
  }>({ type: 'idle', message: '' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-[22px]')
            entry.target.classList.add('opacity-100', 'translate-y-0')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    setContactStatus({ type: 'sending', message: 'Sending your message...' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
        }),
      })
      const result = (await response.json()) as { message?: string }

      if (!response.ok) {
        throw new Error(result.message || 'Your message could not be sent. Please try again.')
      }

      form.reset()
      setContactStatus({
        type: 'success',
        message: result.message || 'Message sent. Thanks for reaching out!',
      })
    } catch (error) {
      setContactStatus({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Your message could not be sent. Please try again.',
      })
    }
  }

  return (
    <div className="overflow-clip">
      <NavBar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="top">
        <section className="relative isolate mx-auto grid min-h-[min(760px,calc(100svh-100px))] w-[min(1160px,calc(100%_-_96px))] grid-cols-[1.05fr_.95fr] items-center gap-[5%] py-[112px] pt-[76px] pb-[112px] max-[980px]:w-[min(1160px,calc(100%_-_56px))] max-[980px]:gap-[3%] max-[760px]:min-h-0 max-[760px]:w-[min(620px,calc(100%_-_36px))] max-[760px]:flex max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-[38px] max-[760px]:py-[78px] max-[760px]:pt-[70px] max-[760px]:pb-[102px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            <div className="pointer-events-auto absolute top-[13%] right-[4%] flex animate-drift items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-4 py-2.5 text-[10px] tracking-[.12em] text-accent-bright opacity-30 shadow-xl backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:scale-105 hover:opacity-80 motion-reduce:animate-none max-[760px]:top-[4%] max-[760px]:right-[2%]">
              <BrainCircuit aria-hidden="true" className="size-4" /> AI systems
            </div>
            <div className="pointer-events-auto absolute top-[48%] right-[43%] flex animate-drift items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-4 py-2.5 text-[10px] tracking-[.12em] text-accent-bright opacity-25 shadow-xl backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:scale-105 hover:opacity-80 motion-reduce:animate-none max-[760px]:top-[39%] max-[760px]:right-[1%]">
              <Code2 aria-hidden="true" className="size-4" /> TypeScript
            </div>
            <div className="pointer-events-auto absolute bottom-[21%] left-[44%] flex animate-drift items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-4 py-2.5 text-[10px] tracking-[.12em] text-accent-bright opacity-25 shadow-xl backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:scale-105 hover:opacity-80 motion-reduce:animate-none max-[760px]:bottom-[19%] max-[760px]:left-[1%]">
              <Database aria-hidden="true" className="size-4" /> Data
            </div>
            <div className="pointer-events-auto absolute right-[3%] bottom-[10%] flex animate-drift items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-4 py-2.5 text-[10px] tracking-[.12em] text-accent-bright opacity-30 shadow-xl backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:scale-105 hover:opacity-80 motion-reduce:animate-none max-[760px]:hidden">
              <Cloud aria-hidden="true" className="size-4" /> Cloud
            </div>
          </div>
          <div data-reveal className="relative z-10 translate-y-[22px] opacity-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none">
            <p className="flex items-center gap-[11px] text-[10px] leading-[1.5] font-bold tracking-[.16em] text-accent-bright uppercase"><span className="h-[7px] w-[7px] rounded-full bg-accent-bright shadow-[0_0_0_5px_var(--accent-soft)]" />Hello! I&apos;m</p>
            <h1 className="mt-[25px] mb-[22px] font-display text-[clamp(68px,9.4vw,126px)] leading-[.89] font-normal tracking-[-.075em] max-[760px]:text-[clamp(66px,16vw,100px)]">Dilshan<br /><em className="text-accent-bright not-italic">Arachchige.</em></h1>
            <p className="max-w-[490px] text-[16px] leading-[1.85] text-muted max-[760px]:max-w-[440px] max-[760px]:text-[14px]">
              I build thoughtful digital products, from useful web experiences to AI-powered tools.
            </p>
            <div className="mt-[34px] flex items-center gap-[28px]">
              <a className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-accent px-6 text-[11px] font-bold tracking-[.03em] text-[#fff8f5] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#dc5962]" href="#projects">
                View my work <ArrowDown aria-hidden="true" className="size-[15px]" />
              </a>
              <a className="inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-accent-bright" href="mailto:dilshan.t.arachchige@gmail.com">
                Let&apos;s talk <ArrowUpRight aria-hidden="true" className="size-[15px]" />
              </a>
            </div>
          </div>
          <div data-reveal className="relative z-10 w-[min(100%,470px)] justify-self-end translate-y-[22px] opacity-0 transition-[opacity,transform] delay-[140ms] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none max-[760px]:w-[min(100%,420px)] max-[760px]:self-center">
            <div className="">
              <Image
                className="h-full w-full object-cover object-[center_27%]"
                src="/me-224.png"
                alt="Portrait of Dilshan Arachchige"
                width={1080}
                height={1350}
                priority
              />
            </div>
          </div>
          <a href="#projects" className="absolute bottom-[35px] left-0 z-10 flex items-center gap-2.5 text-[9px] tracking-[.15em] text-muted-strong uppercase max-[760px]:bottom-[29px]">
            <span>Explore the portfolio</span><ArrowDown aria-hidden="true" className="size-[13px] text-accent-bright" />
          </a>
        </section>

        <section id="about" data-reveal className="mx-auto w-[min(1160px,calc(100%_-_96px))] border-t border-border py-24 translate-y-[22px] opacity-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none max-[980px]:w-[min(1160px,calc(100%_-_56px))] max-[760px]:w-[min(620px,calc(100%_-_36px))] max-[760px]:py-16">
          <div className="mx-auto w-full max-w-[900px]">
            <p className="mb-4 text-[10px] font-semibold tracking-[.18em] text-accent-bright uppercase">About me</p>
            <h2 className="font-display text-[clamp(42px,5.5vw,68px)] leading-[.98] font-normal tracking-[-.045em] max-[760px]:text-[clamp(40px,11vw,58px)]">A little about me.</h2>
            <div className="mt-7 space-y-4 text-[15px] leading-[1.9] text-muted max-[760px]:text-[14px]">
              <p>
                I&apos;m a Software Engineering undergraduate at The Open University of Sri Lanka, based in Middeniya, Sri Lanka, and expecting to graduate in 2027. I build and deploy reliable, user-friendly products, and I&apos;m looking to contribute to a professional software engineering team while continuing to grow.
              </p>
              <p>
                My work ranges from an AI-powered healthcare note generator and a private, local-LLM document Q&amp;A system to PDF processing tools and full-stack business applications. I work across frontend and backend development, APIs, databases, AI integrations, and deployment. I enjoy solving problems, learning new technologies quickly, and working both independently and collaboratively.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {['Full-stack development', 'AI & LLM integration', 'Reliable deployments'].map((focus) => (
                <span className="rounded-full border border-white/10 bg-white/[.025] px-3 py-1.5 text-xs text-muted" key={focus}>{focus}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" data-reveal className="mx-auto grid w-[min(1160px,calc(100%_-_96px))] grid-cols-1 gap-8 border-t border-border py-24 translate-y-[22px] opacity-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none max-[980px]:w-[min(1160px,calc(100%_-_56px))] max-[760px]:gap-6 max-[760px]:w-[min(620px,calc(100%_-_36px))] max-[760px]:py-16">
          <div className="mx-auto w-full max-w-[900px]">
            <p className="mb-4 text-[10px] font-semibold tracking-[.18em] text-accent-bright uppercase">Experience</p>
            <h2 className="font-display text-[clamp(42px,5.5vw,68px)] leading-[.98] font-normal tracking-[-.045em] max-[760px]:text-[clamp(40px,11vw,58px)]">Professional experience.</h2>
            <div className="mt-8 border-y border-border py-6">
              <div className="mb-5">
                <h3 className="flex items-center gap-3 font-display text-[24px] leading-tight font-medium">
                  <BriefcaseBusiness aria-hidden="true" className="size-5 shrink-0 text-accent-bright" />
                  Web Developer &amp; Digital Marketing Intern
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 pl-8 text-sm text-muted">
                  <span>Studyingermany.lk</span>
                  <span aria-hidden="true" className="text-accent-bright">·</span>
                  <span>
                    <time dateTime="2026-11">November 2026</time>
                    {' – '}
                    <time dateTime="2026-12">December 2026</time>
                  </span>
                </div>
              </div>
              <ul className="space-y-3 p-0 list-none">
                {experience.map((item) => (
                  <li className="flex items-start gap-3 text-[14px] leading-[1.75] text-muted max-[760px]:text-[13px]" key={item}>
                    <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent-bright" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" data-reveal className="mx-auto w-[min(1160px,calc(100%_-_96px))] border-t border-border py-24 translate-y-[22px] opacity-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none max-[980px]:w-[min(1160px,calc(100%_-_56px))] max-[760px]:w-[min(620px,calc(100%_-_36px))] max-[760px]:py-16">
          <div className="mb-12 flex items-end justify-between gap-8 max-[760px]:mb-8 max-[760px]:block">
            <div>
              <div className="mb-4 text-[10px] font-semibold tracking-[.18em] text-accent-bright uppercase">Selected work</div>
              <h2 className="font-display text-[clamp(44px,6vw,72px)] leading-[.98] font-normal tracking-[-.045em] max-[760px]:mb-6 max-[760px]:text-[clamp(40px,11vw,58px)]">A few things I&apos;ve built.</h2>
            </div>
            <p className="max-w-[320px] text-[13px] leading-[1.8] text-muted max-[760px]:mt-3">Independent projects shaped by curiosity, craft, and practical engineering.</p>
          </div>
          <div className="grid grid-cols-3 gap-[18px] max-[980px]:grid-cols-2 max-[760px]:grid-cols-1 max-[760px]:gap-[14px]">
            {projects.map((project) => (
              <article className="group min-w-0 border border-border bg-[linear-gradient(160deg,rgba(35,22,24,.8),rgba(20,14,15,.95))] p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-[5px] hover:border-accent-bright/50 hover:bg-surface max-[980px]:last:col-span-full max-[760px]:last:col-auto max-[760px]:p-[17px]" key={project.name}>
                <div className="flex items-center justify-between text-[9px] tracking-[.1em] text-muted-strong">
                  <span>{project.number} / 03</span>
                  <a
                    href="https://github.com/DilshanWA"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Explore ${project.name} on GitHub`}
                  >
                    <ExternalLink aria-hidden="true" className="size-[15px] transition-colors hover:text-accent-bright" />
                  </a>
                </div>
                <div className={`relative my-[19px] mb-[22px] aspect-[16/10] overflow-hidden bg-surface-raised ${project.name === 'QuoteFlow' ? 'max-[980px]:aspect-[16/7] max-[760px]:aspect-[16/10]' : ''}`}>
                  <Image
                    src={project.image}
                    alt={`${project.name} project preview`}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                </div>
                <p className="mb-[7px] text-[8px] leading-[1.5] font-bold tracking-[.16em] text-accent-bright uppercase">{project.eyebrow}</p>
                <h3 className="font-display text-[27px] font-normal tracking-[-.03em]">{project.name}</h3>
                <p className="mt-2.5 min-h-[88px] text-[11px] leading-[1.8] text-muted max-[760px]:min-h-0">{project.description}</p>
                <div className="mt-[17px] flex flex-wrap gap-[6px]">
                  {project.stack.map((tag) => <span className="border border-border px-2 py-1.5 text-[8px] tracking-[.02em] text-muted" key={tag}>{tag}</span>)}
                </div>
                <a
                  className="mt-[22px] inline-flex items-center gap-[7px] text-[10px] font-semibold text-foreground transition-colors hover:text-accent-bright"
                  href="https://github.com/DilshanWA"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore on GitHub <ArrowUpRight aria-hidden="true" className="size-[14px] text-accent-bright" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="expertise" data-reveal className="mx-auto w-[min(1160px,calc(100%_-_96px))] border-t border-border py-24 translate-y-[22px] opacity-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none max-[980px]:w-[min(1160px,calc(100%_-_56px))] max-[760px]:w-[min(620px,calc(100%_-_36px))] max-[760px]:py-16">
          <div className="mx-auto w-full max-w-[900px]">
            <header className="mb-12 max-[760px]:mb-9">
              <p className="mb-4 text-[10px] font-semibold tracking-[.18em] text-accent-bright uppercase">Skills &amp; tools</p>
              <h2 className="font-display text-[clamp(44px,6vw,72px)] leading-[.98] font-normal tracking-[-.045em] max-[760px]:text-[clamp(40px,11vw,58px)]">A practical toolkit.</h2>
              <p className="mt-4 max-w-[560px] text-sm leading-[1.8] text-muted">
                Technologies I use to build end-to-end products, from thoughtful interfaces to reliable AI-powered services.
              </p>
            </header>
            <div className="divide-y divide-border border-y border-border">
              {skillGroups.map(({ icon: Icon, label, items }) => (
                <article className="grid grid-cols-[220px_1fr] items-start gap-8 py-5 max-[760px]:grid-cols-1 max-[760px]:gap-3 max-[760px]:py-5" key={label}>
                  <h3 className="flex items-center gap-3 pt-0.5 text-[11px] font-semibold tracking-[.12em] text-muted-strong uppercase">
                    <Icon aria-hidden="true" className="size-4 shrink-0 text-accent-bright" />
                    {label}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
                    {items.split(' · ').map((item, index) => (
                      <span className="inline-flex items-center gap-2.5 text-sm leading-relaxed text-muted" key={item}>
                        {index > 0 && <span aria-hidden="true" className="text-accent-bright/70">·</span>}
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="background" data-reveal className="mx-auto w-[min(1160px,calc(100%_-_96px))] border-t border-border py-24 translate-y-[22px] opacity-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none max-[980px]:w-[min(1160px,calc(100%_-_56px))] max-[760px]:w-[min(620px,calc(100%_-_36px))] max-[760px]:py-16">
          <div>
            <p className="mb-4 text-[10px] font-semibold tracking-[.18em] text-accent-bright uppercase">Education &amp; credentials</p>
            <h2 className="mb-12 max-w-[820px] font-display text-[clamp(44px,6vw,72px)] leading-[.98] font-normal tracking-[-.045em] max-[760px]:mb-9 max-[760px]:text-[clamp(40px,11vw,58px)]">Learning by doing.</h2>
            <div className="grid grid-cols-[.8fr_1.2fr] gap-14 max-[760px]:grid-cols-1 max-[760px]:gap-10">
              <section aria-labelledby="education-heading">
                <h3 id="education-heading" className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[.16em] text-muted-strong uppercase">
                  <GraduationCap aria-hidden="true" className="size-4 text-accent-bright" /> Education
                </h3>
                <div className="divide-y divide-border border-y border-border">
                  {education.map(([degree, institution, date]) => (
                    <article className="flex items-start justify-between gap-8 py-5 max-[760px]:flex-col max-[760px]:gap-2" key={degree}>
                      <div>
                        <h4 className="text-[15px] font-semibold">{degree}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">{institution}</p>
                      </div>
                      <time className="shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-muted-strong">{date}</time>
                    </article>
                  ))}
                </div>
              </section>
              <section aria-labelledby="certifications-heading">
                <h3 id="certifications-heading" className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[.16em] text-muted-strong uppercase">
                  <Sparkles aria-hidden="true" className="size-4 text-accent-bright" /> CertificationsS
                </h3>
                <div className="divide-y divide-border border-y border-border">
                  {certificates.map(([name, issuer, date]) => (
                    <article className="flex items-start justify-between gap-8 py-4 max-[760px]:flex-col max-[760px]:gap-1" key={name}>
                      <div>
                        <h4 className="text-sm font-semibold">{name}</h4>
                        <p className="mt-1 text-xs text-muted">{issuer}</p>
                      </div>
                      <time className="shrink-0 text-[11px] text-muted-strong">{date}</time>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </section>

        <section id="contact" data-reveal className="mx-auto w-[min(1160px,calc(100%_-_96px))] border-t border-border py-24 translate-y-[22px] opacity-0 transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none max-[980px]:w-[min(1160px,calc(100%_-_56px))] max-[760px]:w-[min(620px,calc(100%_-_36px))] max-[760px]:py-16">
          <div className="grid grid-cols-[1.05fr_.95fr] gap-16 max-[980px]:gap-10 max-[760px]:grid-cols-1 max-[760px]:gap-14">
            <div>
              <p className="mb-4 text-[10px] font-semibold tracking-[.18em] text-accent-bright uppercase">Contact</p>
              <h2 className="font-display text-[clamp(48px,6vw,76px)] leading-[.95] font-normal tracking-[-.05em] max-[760px]:text-[clamp(44px,12vw,68px)]">Send a message.</h2>
              <p className="mt-5 max-w-[540px] text-sm leading-[1.8] text-muted">Have a project in mind or a question? Send a note and I&apos;ll get back to you.</p>
              <form
                aria-busy={contactStatus.type === 'sending'}
                className="mt-9 space-y-5"
                onSubmit={handleContactSubmit}
              >
                <label className="block text-xs font-medium text-foreground" htmlFor="contact-name">
                  Name
                  <input className="mt-2 block w-full rounded-xl border border-white/10 bg-white/[.03] px-4 py-3.5 text-sm text-foreground placeholder:text-muted-strong transition focus:border-accent-bright/60 focus:outline-none focus:ring-2 focus:ring-accent-bright/15" id="contact-name" name="name" autoComplete="name" maxLength={100} placeholder="Your name" required />
                </label>
                <label className="block text-xs font-medium text-foreground" htmlFor="contact-email">
                  Email
                  <input className="mt-2 block w-full rounded-xl border border-white/10 bg-white/[.03] px-4 py-3.5 text-sm text-foreground placeholder:text-muted-strong transition focus:border-accent-bright/60 focus:outline-none focus:ring-2 focus:ring-accent-bright/15" id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required />
                </label>
                <label className="block text-xs font-medium text-foreground" htmlFor="contact-message">
                  Message
                  <textarea className="mt-2 block min-h-36 w-full resize-y rounded-xl border border-white/10 bg-white/[.03] px-4 py-3.5 text-sm leading-relaxed text-foreground placeholder:text-muted-strong transition focus:border-accent-bright/60 focus:outline-none focus:ring-2 focus:ring-accent-bright/15" id="contact-message" name="message" maxLength={5000} placeholder="Tell me a little about what you have in mind..." required />
                </label>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button className="inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#dc5962] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-bright disabled:cursor-not-allowed disabled:opacity-60" disabled={contactStatus.type === 'sending'} type="submit">
                    {contactStatus.type === 'sending' ? 'Sending...' : 'Send a message'} <ArrowUpRight aria-hidden="true" className="size-4" />
                  </button>
                  {contactStatus.message && (
                    <p
                      aria-live="polite"
                      className={`text-xs ${contactStatus.type === 'error' ? 'text-red-400' : 'text-muted-strong'}`}
                      role="status"
                    >
                      {contactStatus.message}
                    </p>
                  )}
                </div>
              </form>
            </div>
            <aside aria-labelledby="contact-details-heading" className="pt-1">
              <h3 id="contact-details-heading" className="font-display text-[clamp(34px,4vw,48px)] leading-[1.05] font-semibold tracking-[-.035em]">
                Let&apos;s build something <span className="text-accent-bright">great</span>
              </h3>
              <p className="mt-5 max-w-[440px] text-[15px] leading-[1.7] text-muted">
                I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <ul className="mt-[60px] space-y-3 p-0 list-none max-[760px]:mt-7">
                <li>
                  <a className="group flex items-center gap-4 text-sm text-foreground transition-colors hover:text-accent-bright" href="mailto:dilshan.personal12@gmail.com">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#171314] transition-transform group-hover:scale-105"><Mail aria-hidden="true" className="size-[18px]" /></span>
                    dilshan.t.arachchige@gmail.com
                  </a>
                </li>
                <li>
                  <a className="group flex items-center gap-4 text-sm text-foreground transition-colors hover:text-accent-bright" href="tel:+94761606311">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#171314] transition-transform group-hover:scale-105"><Phone aria-hidden="true" className="size-[18px]" /></span>
                    +94 76 1606 311
                  </a>
                </li>
                <li>
                  <a className="group flex items-center gap-4 text-sm text-foreground transition-colors hover:text-accent-bright" href="https://www.linkedin.com/in/dilshan-madusanka/" target="_blank" rel="noreferrer">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#171314] transition-transform group-hover:scale-105"><Linkedin aria-hidden="true" className="size-[19px]" /></span>
                    linkedin.com/in/dilshan-madusanka
                  </a>
                </li>
                <li>
                  <a className="group flex items-center gap-4 text-sm text-foreground transition-colors hover:text-accent-bright" href="https://github.com/DilshanWA" target="_blank" rel="noreferrer">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#171314] transition-transform group-hover:scale-105"><Github aria-hidden="true" className="size-[19px]" /></span>
                    github.com/DilshanWA
                  </a>
                </li>
                <li>
                  <a className="group flex items-center gap-4 text-sm text-foreground transition-colors hover:text-accent-bright" href="https://www.facebook.com/dilshan.thathsara" target="_blank" rel="noreferrer">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#171314] transition-transform group-hover:scale-105"><Facebook aria-hidden="true" className="size-[19px]" /></span>
                    facebook.com/dilshan.thathsara
                  </a>
                </li>
              </ul>
              <div className="mt-9 border-t border-border pt-6">
                <h4 className="text-sm font-semibold">Current Status</h4>
                <p className="mt-3 flex items-center gap-2.5 text-sm text-muted">
                  <span aria-hidden="true" className="size-3 rounded-full bg-accent-bright" />
                  Available for internship opportunities
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-[min(1160px,calc(100%_-_96px))] flex-wrap items-center justify-between gap-8 py-8 max-[980px]:w-[min(1160px,calc(100%_-_56px))] max-[760px]:w-[min(620px,calc(100%_-_36px))]">
          <a className="font-display text-xl text-foreground" href="#top">Dilshan Arachchige<span className="text-accent-bright">.</span></a>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted">
            <a className="transition hover:text-foreground" href="#about">About</a>
            <a className="transition hover:text-foreground" href="#experience">Experience</a>
            <a className="transition hover:text-foreground" href="#projects">Projects</a>
            <a className="transition hover:text-foreground" href="#expertise">Skills</a>
            <a className="transition hover:text-foreground" href="#background">Education</a>
            <a className="transition hover:text-foreground" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a aria-label="GitHub" className="grid size-10 place-items-center rounded-full border border-white/10 text-muted transition hover:border-accent-bright/50 hover:text-accent-bright" href="https://github.com/DilshanWA" target="_blank" rel="noreferrer"><Github aria-hidden="true" className="size-4" /></a>
            <a aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full border border-white/10 text-muted transition hover:border-accent-bright/50 hover:text-accent-bright" href="https://www.linkedin.com/in/dilshan-madusanka/" target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" className="size-4" /></a>
            <a aria-label="Email" className="grid size-10 place-items-center rounded-full border border-white/10 text-muted transition hover:border-accent-bright/50 hover:text-accent-bright" href="mailto:dilshan.t.arachchige@gmail.com"><Mail aria-hidden="true" className="size-4" /></a>
          </div>
          <p className="w-full border-t border-border pt-5 text-[11px] text-muted-strong">© {new Date().getFullYear()} Dilshan Arachchige <span className="mx-2 text-accent-bright">·</span> Designed and built with care.</p>
        </div>
      </footer>
    </div>
  )
}
