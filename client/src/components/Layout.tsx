import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/40 dark:bg-gray-900/60 sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link to={"/"} className="font-semibold text-lg flex items-center gap-2">
            <Logo />
            <span>TripSync</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link to="/app" className="hover:underline">Dashboard</Link>
            <Link to="/search" className="hover:underline">Find Users</Link>
            <Link to="/trip/new" className="hover:underline">New Trip</Link>
            <Link to="/account" className="hover:underline">Account</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        {children}
      </main>
    </div>
  );
}


