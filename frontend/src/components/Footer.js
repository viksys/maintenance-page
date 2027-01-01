import React from 'react';
import SocialLinks from '@/components/SocialLinks';
import { Link } from 'react-router-dom';
import { SOCIAL } from '@/data/social';

const COLUMNS = [
  {
    heading: 'RESOURCES',
    links: [
      { label: 'Knowledge Base', to: '/knowledge' },
    ],
  },
  {
    heading: 'COMPANY',
    links: [
      { label: 'About', to: '/company' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    heading: 'LEGAL',
    links: [
      { label: 'Privacy', to: '/privacy-policy' },
      { label: 'Terms', to: '/terms-of-use' },
      { label: 'Cookies', to: '/cookie-policy' },
    ],
  },
];

const MOBILE_SECTIONS = [
  {
    heading: 'COMPANY',
    links: COLUMNS[1].links.filter(
      l => l.to === '/company'
    ),
  },
  {
    heading: 'WORK WITH US',
    links: COLUMNS[1].links.filter(
      l => l.to === '/careers'
    ),
  },
  {
    heading: 'RESOURCES',
    links: COLUMNS[0].links,
  },
  {
    heading: 'CONTACT',
    links: COLUMNS[1].links.filter(
      l => l.to === '/contact'
    ),
  },
];

export default function Footer({ variant = 'dark' }) {

  const isDark = variant === 'dark';

  const bg = isDark
    ? 'var(--ink)'
    : 'var(--text-on-dark)';

  const border = isDark
    ? 'var(--night-line)'
    : 'var(--stone-100)';

  const heading = isDark
    ? 'var(--text-on-dark)'
    : 'var(--ink)';

  const link = isDark
    ? 'var(--text-on-dark-2)'
    : 'var(--text-tertiary)';

  const faint = isDark
    ? 'var(--text-on-dark-3)'
    : 'var(--text-secondary)';

  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: bg,
        color: link,
        borderTop: `1px solid ${border}`,
      }}
    >

      {/* Main Footer Container */}

      <div
        className="container-x"
        style={{
          paddingTop: 'clamp(48px, 4vw, 68px)',
          paddingBottom: 'clamp(36px, 3vw, 52px)',
        }}
      >

        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-10 gap-y-12">

          {/* VIKASANA Original Logo */}

          <div className="col-span-2 md:col-span-6">

            <div className="mb-5">

  <img
    src={
      isDark
        ? '/assets/img/Vikasana_Systems_on-dark.svg'
        : '/assets/img/Vikasana_Systems_on-light.svg'
    }
    alt="VIKASANA Systems"
    width={234}
    height={39}
    loading="lazy"
    decoding="async"
    style={{
      width: 234,
      maxWidth: '100%',
      height: 'auto',
      display: 'block',
    }}
  />

</div>

          </div>

          {/* Desktop Footer Navigation */}

          {COLUMNS.map(c => (

            <div
              key={c.heading}
              className="hidden md:block md:col-span-2"
            >

              <div
                className="meta mb-2"
                style={{ color: heading }}
              >
                {c.heading}
              </div>

              <ul>

                {c.links.map(l => (

                  <li key={l.to}>

                    <Link
                      to={l.to}
                      className="text-[14px] transition-colors flex items-center"
                      style={{
                        color: link,
                        minHeight: 44,
                      }}
                      onMouseEnter={e =>
                        (e.currentTarget.style.color = heading)
                      }
                      onMouseLeave={e =>
                        (e.currentTarget.style.color = link)
                      }
                    >
                      {l.label}
                    </Link>

                  </li>

                ))}

              </ul>

            </div>

          ))}

          {/* Mobile Accordion Footer */}

          <div className="col-span-2 md:hidden">

            {MOBILE_SECTIONS.map(section => (

              <details
                key={section.heading}
                className="mobile-footer-section"
                style={{ borderColor: border }}
              >

                <summary style={{ color: heading }}>
                  {section.heading}
                </summary>

                <ul>

                  {section.links.map(l => (

                    <li key={l.to}>

                      <Link
                        to={l.to}
                        style={{ color: link }}
                      >
                        {l.label}
                      </Link>

                    </li>

                  ))}

                </ul>

              </details>

            ))}

            {/* Mobile Social Media Accordion */}

            <details
              className="mobile-footer-section"
              style={{ borderColor: border }}
            >

              <summary style={{ color: heading }}>
                SOCIAL
              </summary>

              <ul className="mobile-footer-social">

  {SOCIAL.map(({ key, label, href, Icon }) => (

    <li key={key}>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: link }}
      >

        <span>{label.replace('VIKASANA Systems on ', '')}</span>

        <Icon
          width={20}
          height={20}
          aria-hidden="true"
          focusable="false"
        />

      </a>

    </li>

  ))}

</ul>

            </details>

            {/* Mobile Legal and Copyright Section */}

            <div
              className="mobile-footer-bottom text-center"
              style={{ color: link }}
            >

              {/* Horizontal Legal Links */}

              <div
                className="mobile-footer-legal"
                style={{ borderColor: border }}
              >

                {COLUMNS[2].links.map(l => (

                  <Link
                    key={l.to}
                    to={l.to}
                    style={{ color: link }}
                  >
                    {l.label}
                  </Link>

                ))}

              </div>

              {/* Copyright */}

              <div className="mobile-footer-copyright text-center">

                <p>
                  © {year} VIKASANA SYSTEMS PRIVATE LIMITED
                </p>

                <p>All rights reserved.</p>

                {/* Centre Aligned Address */}

                <p className="mt-4 text-center">
                  BALMATTA ROAD · MANGALORE
                  <br />
                  KARNATAKA · INDIA · 575001
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Desktop Copyright Section */}

      <div
        className="hidden md:block"
        style={{
          borderTop: `1px solid ${border}`,
        }}
      >

        <div className="container-x py-6 flex flex-col md:flex-row justify-between items-center gap-3">

          <div
            className="meta"
            style={{
              color: faint,
              fontSize: '11px',
              letterSpacing: '0.08em',
            }}
          >
            © {year} VIKASANA SYSTEMS PRIVATE LIMITED · ALL RIGHTS RESERVED
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6">

            <div
              className="meta order-2 md:order-1"
              style={{
                color: faint,
                fontSize: '11px',
                letterSpacing: '0.08em',
              }}
            >
              BALMATTA ROAD · MANGALORE · KARNATAKA · INDIA · 575001
            </div>

            <SocialLinks
              className="order-1 md:order-2"
              color={faint}
              hoverColor={link}
            />

          </div>

        </div>

      </div>

    </footer>
  );
}