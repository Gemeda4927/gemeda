import { person } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-sm text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-6 sm:px-8">
        <p>
          © {new Date().getFullYear()} {person.name}
        </p>
        <a href="https://github.com/Gemeda4927/gemeda" className="hover:text-white">
          Source code
        </a>
      </div>
    </footer>
  )
}
