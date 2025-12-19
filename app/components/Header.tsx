import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-white/10 bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-4">
        <Link
          href="/"
          className="text-xl font-bold text-primary"
        >
          NascaFlux
        </Link>

        <nav className="flex gap-6 text-sm text-gray-400">
          <Link href="/observability" className="hover:text-primary">
            Observability
          </Link>
          <Link href="/devops" className="hover:text-primary">
            DevOps
          </Link>
          <Link href="/security" className="hover:text-primary">
            Security
          </Link>
          <Link href="/finops" className="hover:text-primary">
            FinOps
          </Link>
          <Link href="/migration-assessment" className="hover:text-primary">
            Migration
          </Link>
          <Link href="/training" className="hover:text-primary">
            Training
          </Link>
        </nav>
        <Link
          href="/contact"
          className="rounded-md bg-primary px-3 py-1 text-black hover:bg-accent"
        >
          Contact
        </Link>

      </div>
    </header>
  );
}
