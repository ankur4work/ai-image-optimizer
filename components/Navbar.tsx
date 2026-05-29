"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";

const INSTALL_URL =
  "https://apps.shopify.com/image-optimizer-3";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white text-lg">ALT AI</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-slate-300 hover:text-white text-sm transition-colors">
              Features
            </Link>
            <Link href="/#how-it-works" className="text-slate-300 hover:text-white text-sm transition-colors">
              How It Works
            </Link>
            <Link href="/pricing" className="text-slate-300 hover:text-white text-sm transition-colors">
              Pricing
            </Link>
            <Link href="/privacy" className="text-slate-300 hover:text-white text-sm transition-colors">
              Privacy
            </Link>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={INSTALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Install Free Trial
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-slate-300 hover:text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 flex flex-col gap-4">
          <Link href="/#features" className="text-slate-300 hover:text-white text-sm" onClick={() => setOpen(false)}>
            Features
          </Link>
          <Link href="/#how-it-works" className="text-slate-300 hover:text-white text-sm" onClick={() => setOpen(false)}>
            How It Works
          </Link>
          <Link href="/pricing" className="text-slate-300 hover:text-white text-sm" onClick={() => setOpen(false)}>
            Pricing
          </Link>
          <Link href="/privacy" className="text-slate-300 hover:text-white text-sm" onClick={() => setOpen(false)}>
            Privacy
          </Link>
          <a
            href={INSTALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-lg text-center transition-colors"
          >
            Install Free Trial
          </a>
        </div>
      )}
    </nav>
  );
}
