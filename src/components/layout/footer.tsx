import Link from "next/link";
import { siteConfig, footerNav } from "@/lib/site";
import { Icon } from "@/components/ui/icon";

const columns = [footerNav.network, footerNav.resources, footerNav.legal];

export function Footer() {
  return (
    <footer className="w-full bg-primary text-on-primary">
      <div className="container-shell grid grid-cols-1 gap-12 py-section-gap md:grid-cols-4">
        {/* Brand */}
        <div>
          <span className="mb-6 block font-headline-md text-headline-md text-on-primary">{siteConfig.name}</span>
          <p className="mb-6 font-body-md text-body-md text-on-primary-container">
            Elevating global leadership through precision talent acquisition and executive intelligence.
          </p>
          <div className="flex gap-4">
            {[
              { icon: "public", label: "Global" },
              { icon: "work", label: "LinkedIn" },
              { icon: "diversity_3", label: "Community" },
            ].map((s) => (
              <a
                key={s.icon}
                href="#"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-on-primary/20 transition-all hover:bg-on-primary hover:text-primary"
              >
                <Icon name={s.icon} className="text-base" />
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="mb-6 font-bold text-on-primary">{col.title}</h2>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-on-primary-container transition-colors hover:text-on-primary hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-shell flex flex-col items-center justify-between gap-4 border-t border-on-primary/10 py-8 md:flex-row">
        <p className="text-sm text-on-primary-container">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved. Precision Executive Recruitment.
        </p>
        <div className="flex items-center gap-2 text-sm text-on-primary-container">
          <Icon name="mail" className="text-sm" />
          <span className="font-bold text-on-primary">{siteConfig.email}</span>
        </div>
      </div>
    </footer>
  );
}
