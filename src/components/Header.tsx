import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, ChevronRight } from 'lucide-react'
import NewsTicker from './NewsTicker'

// Items without an href have no page yet — they render as plain, non-clickable text
type GroupItem = { name: string; href?: string }
type NavGroup = { name: string; items: GroupItem[] }

type NavItem =
  | { name: string; href: string; dropdown?: never; groups?: never }
  | { name: string; dropdown: { name: string; href: string }[]; href?: never; groups?: never }
  | { name: string; groups: NavGroup[]; href?: never; dropdown?: never }

const navigation: NavItem[] = [
  { name: 'Home', href: '/' },
  {
    name: 'Services',
    groups: [
      {
        name: 'Geospatial & Field Operations',
        items: [
          { name: 'Global Street Data Collection', href: '/services/global-street-data-collection' },
          { name: 'Global Fleet & Collection Operations', href: '/services/global-fleet-collection-operations' },
          { name: 'Basemaps, POI & Location Data Operations', href: '/services/basemap-poi-annotation' },
          { name: 'GeoAI & Computer Vision', href: '/services/geoai-computer-vision' },
          { name: 'Utility GIS & Asset Intelligence', href: '/services/utility-network-intelligence' },
        ],
      },
      {
        name: 'Technology & Infrastructure Services',
        items: [
          { name: 'Telecom Network Intelligence', href: '/services/telecom-network-intelligence' },
          { name: 'Data Center Infrastructure & Operations', href: '/services/data-center-lifecycle' },
          { name: 'Technology Consulting', href: '/services/technology-consultancy' },
          { name: 'ERP Services', href: '/services/erp' },
        ],
      },
      {
        name: 'Workforce & Program Delivery',
        items: [
          { name: 'Staffing & Workforce Solutions', href: '/services/staffing-solutions' },
          { name: 'Program Management', href: '/services/program-management' },
        ],
      },
    ],
  },
  {
    name: 'Technologies',
    dropdown: [
      { name: 'GIS', href: '/technologies/gis' },
      { name: 'API Integration', href: '/technologies/api-integration' },
      { name: 'Analytics & Information Management', href: '/technologies/analytics' },
      { name: 'Cloud Technologies', href: '/technologies/cloud' },
      { name: 'Cyber Security', href: '/technologies/cyber-security' },
      { name: 'Data Warehouse', href: '/technologies/data-warehouse' },
      { name: 'DevOps', href: '/technologies/devops' },
      { name: 'Intelligent Automation & Robotics', href: '/technologies/automation' },
      { name: 'IT Infrastructure & Managed Services', href: '/technologies/it-infrastructure' },
      { name: 'Web Technologies', href: '/technologies/web' },
    ],
  },
  {
    name: 'Insights',
    dropdown: [
      { name: 'Blog', href: '/blogs' },
      { name: 'News', href: '/news' },
      { name: 'LinkedIn', href: 'https://www.linkedin.com/company/jsan-consulting-group/posts/?feedView=all' },
    ],
  },
  {
    name: 'In-House Apps',
    dropdown: [
      { name: 'JSAN VTS', href: '/products/jsan-vts' },
      { name: 'JSAN POI Express', href: '/products/poi-express' },
      { name: 'JSAN Travel Desk', href: '/products/travel-desk' },
      { name: 'JSAN GeoDiscover', href: '/products/geodiscover' },
    ],
  },
  { name: 'About', href: '/about' },
  { name: 'Careers', href: '/careers' },
  { name: 'Contact Us', href: '/contact' },
]

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null)
  const [mobileOpenGroup, setMobileOpenGroup] = useState<string | null>(null)
  // Covers the nav row *and* the mega panel; anchoring it on the nav row only
  // meant a mousedown inside the panel counted as "outside" and unmounted the
  // link before its click could fire.
  const headerRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const location = useLocation()

  // Hover intent: open immediately, close after a short grace period so the
  // pointer can travel from the nav item down into the panel.
  const openMenu = (name: string) => {
    window.clearTimeout(closeTimer.current)
    setOpenDropdown(name)
  }
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpenDropdown(null), 160)
  }
  const cancelClose = () => window.clearTimeout(closeTimer.current)

  const activeItem = navigation.find((item) => item.name === openDropdown)

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close dropdown on route change
  useEffect(() => {
    setOpenDropdown(null)
    setMobileOpenDropdown(null)
    setMobileOpenGroup(null)
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  // Header is always solid white and sticky
  const showLight = true

  const navLinkClass = `text-base font-semibold transition-colors flex items-center gap-1 ${
    showLight ? 'text-[#0050a9] hover:text-[#0050a9]' : 'text-white/90 hover:text-white'
  }`

  return (
    <>
      {/* Announcement Bar (site-wide running news ticker) */}
      <div className="announcement-bar fixed top-0 left-0 right-0 z-50 bg-[#0050a9] text-white h-11 flex items-stretch overflow-hidden">
        <NewsTicker />
      </div>

      {/* Main Header */}
      <header
        ref={headerRef}
        className={`fixed top-11 left-0 right-0 z-50 transition-all duration-300 ${showLight
          ? 'bg-white shadow-md py-3'
          : 'bg-transparent py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src="/footer-logo.png"
                alt="JSAN"
                className={`transition-all w-[150px] h-auto ${showLight ? '' : 'brightness-0 invert'}`}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => {
                const hasMenu = Boolean(item.dropdown || item.groups)

                if (hasMenu) {
                  const isOpen = openDropdown === item.name
                  return (
                    <div
                      key={item.name}
                      className="relative"
                      onMouseEnter={() => openMenu(item.name)}
                      onMouseLeave={scheduleClose}
                    >
                      <button
                        onClick={() => setOpenDropdown(isOpen ? null : item.name)}
                        onFocus={() => openMenu(item.name)}
                        aria-expanded={isOpen}
                        className={`${navLinkClass} py-2`}
                      >
                        {item.name}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {/* Active underline */}
                      <span
                        className={`pointer-events-none absolute -bottom-1 left-0 h-0.5 rounded-full bg-gradient-to-r from-[#0050a9] to-[#00d4ff] transition-all duration-300 ${
                          isOpen ? 'w-full opacity-100' : 'w-0 opacity-0'
                        }`}
                      />
                    </div>
                  )
                }

                if (item.href!.startsWith('/') && !item.href!.includes('#')) {
                  return (
                    <Link
                      key={item.name}
                      to={item.href!}
                      onMouseEnter={scheduleClose}
                      className={navLinkClass}
                    >
                      {item.name}
                    </Link>
                  )
                }

                return (
                  <a key={item.name} href={item.href} className={navLinkClass}>
                    {item.name}
                  </a>
                )
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center"
              aria-label="Toggle menu"
            >
              <span
                className={`absolute h-[2px] w-7 rounded-full transition-all duration-300 ease-in-out ${showLight ? 'bg-[#0050a9]' : 'bg-white'
                  } ${isMobileMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-[5px]'}`}
              />
              <span
                className={`absolute h-[2px] w-7 rounded-full transition-all duration-300 ease-in-out ${showLight ? 'bg-[#0050a9]' : 'bg-white'
                  } ${isMobileMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-[5px]'}`}
              />
            </button>
          </nav>
        </div>

        {/* Full-width mega menu */}
        {activeItem && (
          <div
            className="absolute left-0 right-0 top-full hidden lg:block"
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div className="animate-fade-in border-t border-gray-100 bg-white shadow-[0_24px_48px_-24px_rgba(1,47,98,0.45)]">
              {/* Brand hairline */}
              <span className="block h-0.5 w-full bg-gradient-to-r from-[#0050a9] via-[#00d4ff] to-[#0050a9]" />

              <div className="mx-auto max-w-7xl px-6 py-8">
                <div className="grid grid-cols-12 gap-8">
                  {/* Links */}
                  <div className="col-span-9">
                    {activeItem.groups ? (
                      <div className="grid grid-cols-3 gap-8">
                        {activeItem.groups.map((group) => (
                          <div key={group.name}>
                            <h3 className="mb-3 border-b border-gray-100 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00d4ff]">
                              {group.name}
                            </h3>
                            <ul className="space-y-0.5">
                              {group.items.map((sub) =>
                                sub.href ? (
                                  <li key={sub.name}>
                                    <Link
                                      to={sub.href}
                                      onClick={() => setOpenDropdown(null)}
                                      className="group flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-blue-50 hover:text-[#0050a9]"
                                    >
                                      <span className="relative">
                                        {sub.name}
                                        <span className="pointer-events-none absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-[#0050a9] to-[#00d4ff] transition-all duration-300 group-hover:w-full" />
                                      </span>
                                      <ChevronRight className="h-4 w-4 shrink-0 -translate-x-1 text-[#00d4ff] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                                    </Link>
                                  </li>
                                ) : (
                                  <li key={sub.name}>
                                    <span className="block cursor-default select-none rounded-lg px-3 py-2 text-sm font-medium text-gray-400">
                                      {sub.name}
                                    </span>
                                  </li>
                                )
                              )}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ul className="grid grid-cols-3 gap-x-8 gap-y-0.5">
                        {activeItem.dropdown!.map((sub) =>
                          sub.href.startsWith('http') ? (
                            <li key={sub.name}>
                              <a
                                href={sub.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setOpenDropdown(null)}
                                className="group flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-blue-50 hover:text-[#0050a9]"
                              >
                                <span className="relative">
                                  {sub.name}
                                  <span className="pointer-events-none absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-[#0050a9] to-[#00d4ff] transition-all duration-300 group-hover:w-full" />
                                </span>
                                <ChevronRight className="h-4 w-4 shrink-0 -translate-x-1 text-[#00d4ff] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                              </a>
                            </li>
                          ) : (
                            <li key={sub.name}>
                              <Link
                                to={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className="group flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-blue-50 hover:text-[#0050a9]"
                              >
                                <span className="relative">
                                  {sub.name}
                                  <span className="pointer-events-none absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-[#0050a9] to-[#00d4ff] transition-all duration-300 group-hover:w-full" />
                                </span>
                                <ChevronRight className="h-4 w-4 shrink-0 -translate-x-1 text-[#00d4ff] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                              </Link>
                            </li>
                          )
                        )}
                      </ul>
                    )}
                  </div>

                  {/* Promo panel */}
                  <div className="col-span-3">
                    <div
                      className="flex h-full flex-col justify-between rounded-2xl p-6 text-white"
                      style={{ background: 'linear-gradient(140deg, #012f62, #0055b4)' }}
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#00d4ff]">
                          {activeItem.name}
                        </span>
                        <p className="mt-3 text-sm leading-relaxed text-white/80">
                          {activeItem.name === 'Services'
                            ? 'Twelve services across geospatial, technology and workforce delivery.'
                            : activeItem.name === 'Technologies'
                              ? 'The platforms and stacks our delivery teams build on.'
                              : activeItem.name === 'Insights'
                                ? 'Field notes, company news and updates from our teams.'
                                : 'Platforms we build, run and use on our own programmes.'}
                        </p>
                      </div>
                      <Link
                        to={
                          activeItem.name === 'Services'
                            ? '/services'
                            : activeItem.name === 'Technologies'
                              ? '/technologies'
                              : activeItem.name === 'Insights'
                                ? '/blogs'
                                : '/products'
                        }
                        onClick={() => setOpenDropdown(null)}
                        className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0050a9] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-10px_rgba(0,212,255,0.9)]"
                      >
                        View all
                        <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-4 space-y-2">
              {navigation.map((item) => {
                // Grouped dropdown (Services), mobile: heading accordion inside the nav accordion
                if (item.groups) {
                  const mobileGroups = item.groups
                  return (
                    <div key={item.name}>
                      <button
                        onClick={() => {
                          setMobileOpenDropdown(mobileOpenDropdown === item.name ? null : item.name)
                          setMobileOpenGroup(null)
                        }}
                        className="flex items-center justify-between w-full py-3 text-[#0050a9] font-semibold border-b border-gray-100"
                      >
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileOpenDropdown === item.name ? 'rotate-180' : ''}`} />
                      </button>
                      {mobileOpenDropdown === item.name && (
                        <div className="pl-4 pb-2">
                          {mobileGroups.map((group) => (
                            <div key={group.name}>
                              <button
                                onClick={() => setMobileOpenGroup(mobileOpenGroup === group.name ? null : group.name)}
                                className="flex items-center justify-between gap-2 w-full py-2.5 text-left text-[#0050a9] font-semibold text-sm"
                              >
                                {group.name}
                                <ChevronDown className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${mobileOpenGroup === group.name ? 'rotate-180' : ''}`} />
                              </button>
                              {mobileOpenGroup === group.name && (
                                <div className="pl-4 pb-1">
                                  {group.items.map((sub) =>
                                    sub.href ? (
                                      <Link
                                        key={sub.name}
                                        to={sub.href}
                                        className="block py-2.5 text-[#0050a9]/80 font-medium text-sm"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                      >
                                        {sub.name}
                                      </Link>
                                    ) : (
                                      <span
                                        key={sub.name}
                                        className="block py-2.5 text-[#0050a9]/80 font-medium text-sm select-none"
                                      >
                                        {sub.name}
                                      </span>
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                }

                // Dropdown item (Insights) ,mobile
                if (item.dropdown) {
                  const mobileDropdownItems = item.dropdown
                  return (
                    <div key={item.name}>
                      <button
                        onClick={() => setMobileOpenDropdown(mobileOpenDropdown === item.name ? null : item.name)}
                        className="flex items-center justify-between w-full py-3 text-[#0050a9] font-semibold border-b border-gray-100"
                      >
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileOpenDropdown === item.name ? 'rotate-180' : ''}`} />
                      </button>
                      {mobileOpenDropdown === item.name && (
                        <div className="pl-4 pb-2">
                          {mobileDropdownItems.map((sub) =>
                            sub.href.startsWith('http') ? (
                              <a
                                key={sub.name}
                                href={sub.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block py-2.5 text-[#0050a9]/80 font-medium text-sm"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {sub.name}
                              </a>
                            ) : (
                              <Link
                                key={sub.name}
                                to={sub.href}
                                className="block py-2.5 text-[#0050a9]/80 font-medium text-sm"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {sub.name}
                              </Link>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  )
                }

                // Regular mobile links
                if (item.href!.startsWith('/') && !item.href!.includes('#')) {
                  return (
                    <Link
                      key={item.name}
                      to={item.href!}
                      className="block py-3 text-[#0050a9] font-semibold border-b border-gray-100"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )
                }

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block py-3 text-[#0050a9] font-semibold border-b border-gray-100"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                )
              })}
            </div>
          </div>
        )}
      </header>

      {/* Contact Us Sidebar */}
      <Link to="/contact" className="contact-sidebar hidden lg:block">
        Contact us
      </Link>
    </>
  )
}
