import Link from "next/link";
import Container from "../container";
import NavLinks from "./nav-links";
import MobileMenu from "./mobile-menu";
import Button from "@/components/ui/button";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 font-bold text-white shadow-lg shadow-blue-500/20">
              N
            </div>

            <span className="text-2xl font-bold tracking-tight text-white md:visible">
              NextRound AI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <NavLinks />

          {/* Right Actions */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/signup">
              <Button title="Get Started" />
            </Link>

            <Link href="/login">
              <Button title="Login" variant="secondary" />
            </Link>
          </div>

          {/* Mobile Menu */}
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
};

export default Navbar;
