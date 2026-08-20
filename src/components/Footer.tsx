import { Link } from 'react-router-dom'
import { Linkedin, Twitter, Facebook, Instagram, Youtube, Mail, Phone, ArrowRight } from 'lucide-react'

const companyLinks = [
  { name: 'Our Brand', href: '/about', isRoute: true },
  { name: 'Our Leadership', href: '/about', isRoute: true },
  { name: 'Careers', href: '/careers', isRoute: true },
  { name: 'News', href: '/news', isRoute: true },
  { name: 'Blogs', href: '/blogs', isRoute: true },
  { name: 'Events', href: '/news', isRoute: true },
]

const exploreLinks = [
  { name: 'Services', href: '/services', isRoute: true },
  { name: 'Industries', href: '/industries', isRoute: true },
  { name: 'Technologies', href: '/technologies', isRoute: true },
  { name: 'In-House Apps', href: '/in-house-apps', isRoute: true },
  { name: 'Products', href: '/products', isRoute: true },
  { name: 'Sitemap', href: '/sitemap.xml', isRoute: false },
]

const socialLinks = [
  { icon: Linkedin, href: 'https://www.linkedin.com/company/jsan-consulting-group/posts/?feedView=all', label: 'LinkedIn' },
  { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61589727355136', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/jsanconsultinggroup/', label: 'Instagram' },
  { icon: Youtube, href: 'https://www.youtube.com/@JSANConsultingGroup', label: 'YouTube' },
  { icon: Twitter, href: '#', label: 'Twitter' },
]

const legalLinks = [
  { label: 'Terms of Use', href: '#' },
  { label: 'Accessibility', href: '#' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Cookie Notice', href: '#' },
]

const linkClass =
  'group inline-flex items-center gap-1.5 text-sm leading-7 text-white/70 transition-colors hover:text-white'

function FooterLink({ link }: { link: { name: string; href: string; isRoute: boolean } }) {
  const content = (
    <>
      <span className="h-px w-0 bg-[#00d4ff] transition-all duration-300 group-hover:w-3" />
      {link.name}
    </>
  )
  return link.isRoute ? (
    <Link to={link.href} className={linkClass}>
      {content}
    </Link>
  ) : (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {content}
    </a>
  )
}

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#00d4ff]">
      {children}
    </h3>
  )
}

export default function Footer() {
  return (
    <footer
      className="footer relative overflow-hidden pb-20 lg:pb-0"
      style={{ background: 'linear-gradient(120deg, #012f62, #0055b4)' }}
    >
      {/* Brand pattern + accent glows for depth */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-60"
        style={{
          backgroundImage: 'url(/footer-pattern.svg)',
          backgroundRepeat: 'repeat',
          backgroundSize: '100% auto',
          backgroundPosition: 'top center',
        }}
      />
      <div
        className="pointer-events-none absolute -left-32 -top-40 h-[460px] w-[460px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.16), transparent 65%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-52 -right-24 h-[520px] w-[520px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.1), transparent 65%)' }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6">
        <div className="grid grid-cols-1 gap-10 pt-14 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <img src="/logo-white.png" alt="JSAN" className="h-auto w-[160px]" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              A global technology partner delivering geospatial services, network and utility
              intelligence, technology consulting and workforce solutions, with field operations
              across more than 20 countries.
            </p>

            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-white/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00d4ff]/50 hover:bg-[#00d4ff]/15 hover:text-white"
                >
                  <social.icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <ColumnHeading>Company</ColumnHeading>
            <ul className="space-y-0.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <FooterLink link={link} />
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3">
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="space-y-0.5">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <FooterLink link={link} />
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <ColumnHeading>Get in Touch</ColumnHeading>

            <div className="space-y-3">
              <a
                href="mailto:info@jsanconsulting.com"
                className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3 transition-all duration-300 hover:border-[#00d4ff]/40 hover:bg-white/[0.1]"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00d4ff]" />
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-white/50">
                    Business Enquiries
                  </span>
                  <span className="block truncate text-sm text-white/85 group-hover:text-white">
                    info@jsanconsulting.com
                  </span>
                </span>
              </a>

              <a
                href="mailto:hr@jsanconsulting.com"
                className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3 transition-all duration-300 hover:border-[#00d4ff]/40 hover:bg-white/[0.1]"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00d4ff]" />
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-white/50">
                    Careers
                  </span>
                  <span className="block truncate text-sm text-white/85 group-hover:text-white">
                    hr@jsanconsulting.com
                  </span>
                </span>
              </a>

              <a
                href="tel:+442038650798"
                className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3 transition-all duration-300 hover:border-[#00d4ff]/40 hover:bg-white/[0.1]"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#00d4ff]" />
                <span className="min-w-0">
                  <span className="block text-[11px] uppercase tracking-wider text-white/50">Phone</span>
                  <span className="block text-sm text-white/85 group-hover:text-white">
                    +44 20 3865 0798
                  </span>
                </span>
              </a>
            </div>

            <Link
              to="/contact"
              className="group mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0050a9] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(0,212,255,0.9)]"
            >
              Contact Us
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Bottom bar. Extra bottom padding keeps the floating language
            switcher clear of the copyright line. */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 pb-16 md:flex-row lg:pb-6 lg:pr-16">
          <span className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} JSAN, all rights reserved
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm text-white/60 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
