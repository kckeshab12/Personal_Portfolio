"use client";

import Image from "next/image";
import { Download } from "lucide-react";

export default function NavBar() {
  return (
    <nav className="nav-shell">
      <div className="nav-inner">
        <a href="#top" className="brand-wrap" aria-label="Keshab KC, back to top">
          <Image
            src="/Keshab-KC-Logo.png"
            alt=""
            width={40}
            height={40}
            className="brand-logo"
          />
          <div>
            <p className="brand-name">Keshab KC</p>
            <p className="brand-tag">Portfolio</p>
          </div>
        </a>

        <a
          href="/Keshab_KC__CV.pdf"
          target="_blank"
          rel="noreferrer"
          className="nav-cv"
        >
          <Download size={15} />
          CV
        </a>
      </div>
    </nav>
  );
}
