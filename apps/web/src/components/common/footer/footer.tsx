import Link from "next/link";
import Container from "../container";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-white">
      <Container>
        <div className="flex flex-col gap-12 py-14 lg:flex-row lg:justify-between">
          {/* Left Section */}
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 font-bold text-white shadow-lg shadow-blue-500/20">
                N
              </div>

              <h2 className="text-2xl font-bold tracking-tight">
                NextRound AI
              </h2>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
              AI-powered interview preparation platform helping developers
              improve coding, communication, and technical interview skills.
            </p>
          </div>

          {/* Right Grid */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {/* Product */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Product
              </h3>

              <div className="mt-4 flex flex-col gap-3">
                <Link
                  href="#"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Features
                </Link>

                <Link
                  href="#"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Dashboard
                </Link>

                <Link
                  href="#"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Pricing
                </Link>
              </div>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Resources
              </h3>

              <div className="mt-4 flex flex-col gap-3">
                <Link
                  href="#"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Documentation
                </Link>

                <Link
                  href="#"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Interview Guides
                </Link>

                <Link
                  href="#"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Blog
                </Link>
              </div>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Company
              </h3>

              <div className="mt-4 flex flex-col gap-3">
                <Link
                  href="#"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  About
                </Link>

                <Link
                  href="#"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Contact
                </Link>

                <Link
                  href="#"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 py-6 text-center text-sm text-slate-500">
          © 2026 NextRound AI. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;