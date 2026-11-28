import React, { useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Code2,
  Copy,
  ExternalLink,
  LayoutGrid,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Terminal,
  CheckCircle2,
} from 'lucide-react';
import { HERO_METRICS, MARQUEE_ITEMS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onCopy: (text: string, message: string) => void;
}

const DEVELOPER_CODE_TEXT = `const developer = {
  name: "Raju Jinukala",
  role: "React UI & Frontend Developer",
  location: "Hyderabad, India",
  experience: {
    total: "15+ Years",
    dedicatedUI: "5+ Years"
  },
  primaryFocus: [
    "Figma to Pixel-Perfect Code",
    "React Presentation UI Components",
    "Mobile-First Responsive Layouts"
  ],
  currentStatus: "Active UI Developer @ KSM"
};`;

export const HeroSection: React.FC<HeroSectionProps> = ({ onCopy }) => {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    onCopy(DEVELOPER_CODE_TEXT, 'Profile object copied!');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const renderMetricIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'calendar':
        return <Calendar className={className} aria-hidden="true" />;
      case 'code':
        return <Code2 className={className} aria-hidden="true" />;
      case 'aspect':
        return <Maximize2 className={className} aria-hidden="true" />;
      default:
        return <LayoutGrid className={className} aria-hidden="true" />;
    }
  };

  return (
    <div id="top" className="w-full">
      {/* Marquee Ticker Tape */}
      <div className="w-full overflow-hidden bg-[#caf300] text-black border-y-2 border-black py-2.5 font-mono font-black text-xs uppercase tracking-widest">
        <div className="animate-marquee gap-8 items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <React.Fragment key={`${item}-${idx}`}>
              <span>{item}</span>
              <span aria-hidden="true">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="w-full relative overflow-hidden py-12 lg:py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 relative z-10 flex flex-col gap-10">
          {/* Top Metadata Strip (Clean unboxed typography + subtle location bar) */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-black/10 dark:border-white/10 pb-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-bold">
              <span className="text-[#4d5e00] dark:text-[#caf300]">Open to Work</span>
              <span aria-hidden="true" className="text-black/30 dark:text-white/30">
                ·
              </span>
              <span className="text-[#c9185b] dark:text-[#ff4a8d]">Figma to Code</span>
              <span aria-hidden="true" className="text-black/30 dark:text-white/30">
                ·
              </span>
              <span className="text-[#006b75] dark:text-[#00f0ff]">React UI Architect</span>
              <span aria-hidden="true" className="text-black/30 dark:text-white/30">
                ·
              </span>
              <span className="text-[#0f1026] dark:text-white">Immediate Joining</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#4a4768] dark:text-white/70 bg-white dark:bg-[#12131c] px-3.5 py-1.5 rounded-xl border-2 border-black dark:border-white/15 brutal-shadow">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#4d5e00] dark:text-[#caf300]" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span aria-hidden="true" className="text-black/30 dark:text-white/30">
                ·
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#006b75] dark:text-[#00f0ff]" aria-hidden="true" />
                {PROFILE.timezone}
              </span>
            </div>
          </div>

          {/* 12-Column Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Typography & Actions */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-bold bg-[#ff4a8d] text-white px-2.5 py-0.5 rounded border-2 border-black uppercase tracking-wider brutal-shadow">
                    Status: Available
                  </span>
                  <span className="font-mono text-xs font-bold text-[#4d5e00] dark:text-[#caf300]">
                    &lt;Senior UI Craftsman /&gt;
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl text-[#0f1026] dark:text-white tracking-tighter leading-[0.95] text-balance">
                    RAJU <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5a7000] via-[#007a85] to-[#d41c64] dark:from-[#caf300] dark:via-[#00f0ff] dark:to-[#ff4a8d]">
                      JINUKALA
                    </span>
                  </h1>

                  <div className="inline-block max-w-full">
                    <div className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#141522] border-2 border-black dark:border-white/20 brutal-shadow">
                      <p className="font-mono text-xs sm:text-sm font-bold text-[#4d5e00] dark:text-[#caf300]">
                        {PROFILE.roleHeadline}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="font-sans text-base sm:text-lg text-[#272842] dark:text-white/85 leading-relaxed max-w-2xl p-4 rounded-xl bg-white/80 dark:bg-white/[0.03] border-2 border-black/15 dark:border-white/10">
                  UI/Frontend Developer with{' '}
                  <strong className="text-[#0f1026] dark:text-white font-bold bg-[#caf300]/40 dark:bg-[#1d1f2d] px-1.5 py-0.5 rounded border border-black/15 dark:border-white/15">
                    15+ years
                  </strong>{' '}
                  of overall professional experience, including{' '}
                  <strong className="text-[#4d5e00] dark:text-[#caf300] font-bold">
                    ~5 years in UI-focused roles
                  </strong>
                  . Specialized in bridging Figma designs into production-ready responsive interfaces, creating reusable
                  client-facing React presentation components, and engineering mobile-first responsive web apps with
                  pixel-precision.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#contact"
                  className="brutal-btn inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#caf300] text-black font-display font-extrabold text-sm uppercase tracking-wider border-2 border-black brutal-shadow whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#ff4a8d] text-white font-display font-bold text-sm uppercase tracking-wider border-2 border-black brutal-shadow whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                </a>

                <button
                  type="button"
                  onClick={() => onCopy(PROFILE.email, 'Email address copied!')}
                  className="brutal-btn inline-flex items-center gap-1.5 px-4 py-3 min-h-[44px] rounded-xl bg-white dark:bg-[#181926] text-[#0f1026] dark:text-white hover:text-[#4d5e00] dark:hover:text-[#caf300] font-mono text-xs font-bold border-2 border-black dark:border-white/20 brutal-shadow cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </button>

                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-1.5 px-4 py-3 min-h-[44px] rounded-xl bg-[#f0ecfa] dark:bg-[#12131c] text-[#0f1026] dark:text-white/85 hover:text-[#006b75] dark:hover:text-[#00f0ff] font-mono text-xs font-semibold border-2 border-black dark:border-white/15 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#006b75] dark:text-[#00f0ff]" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Code Terminal */}
            <div className="lg:col-span-5 w-full flex">
              <div className="w-full rounded-2xl bg-[#ffffff] dark:bg-[#0e0f17] border-2 border-black dark:border-white/20 overflow-hidden brutal-shadow-lime flex flex-col justify-between">
                {/* Terminal Title Bar */}
                <div className="px-4 py-3 bg-[#f0ecfa] dark:bg-[#181926] border-b-2 border-black dark:border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ff4a8d] border border-black inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#caf300] border border-black inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#00f0ff] border border-black inline-block" />
                  </div>
                  <span className="font-mono text-xs font-bold text-[#0f1026] dark:text-white/80 tracking-wide">
                    raju-profile.tsx
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#12131f] border border-black dark:border-white/20 font-mono text-[11px] font-bold text-[#0f1026] dark:text-[#caf300] hover:bg-[#caf300] hover:text-black transition-colors cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Terminal Body */}
                <div className="p-5 font-mono text-xs sm:text-[13px] text-[#1a1738] dark:text-white/85 space-y-1.5 leading-relaxed overflow-x-auto bg-[#faf8ff] dark:bg-[#090a10] flex-1">
                  <p>
                    <span className="text-[#c9185b] dark:text-[#ff4a8d] font-bold">const</span>{' '}
                    <span className="text-[#4d5e00] dark:text-[#caf300] font-bold">developer</span> = {'{'}
                  </p>
                  <p className="pl-4">
                    <span className="text-[#4a4768] dark:text-white/60">name:</span>{' '}
                    <span className="text-[#006b75] dark:text-[#00f0ff] font-semibold">&quot;Raju Jinukala&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#4a4768] dark:text-white/60">role:</span>{' '}
                    <span className="text-[#006b75] dark:text-[#00f0ff] font-semibold">
                      &quot;React UI &amp; Frontend Developer&quot;
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#4a4768] dark:text-white/60">location:</span>{' '}
                    <span className="text-[#006b75] dark:text-[#00f0ff] font-semibold">&quot;Hyderabad, India&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#4a4768] dark:text-white/60">experience:</span> {'{'}
                  </p>
                  <p className="pl-8">
                    <span className="text-[#656285] dark:text-white/45">total:</span>{' '}
                    <span className="text-[#4d5e00] dark:text-[#caf300] font-bold">&quot;15+ Years&quot;</span>,
                  </p>
                  <p className="pl-8">
                    <span className="text-[#656285] dark:text-white/45">dedicatedUI:</span>{' '}
                    <span className="text-[#c9185b] dark:text-[#ff4a8d] font-bold">&quot;5+ Years&quot;</span>
                  </p>
                  <p className="pl-4">{'}'},</p>
                  <p className="pl-4">
                    <span className="text-[#4a4768] dark:text-white/60">primaryFocus:</span> [
                  </p>
                  <p className="pl-8 text-[#4d5e00] dark:text-[#caf300] font-medium">
                    &quot;Figma to Pixel-Perfect Code&quot;,
                  </p>
                  <p className="pl-8 text-[#006b75] dark:text-[#00f0ff] font-medium">
                    &quot;React Presentation UI Components&quot;,
                  </p>
                  <p className="pl-8 text-[#c9185b] dark:text-[#ff4a8d] font-medium">
                    &quot;Mobile-First Responsive Layouts&quot;
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-[#4a4768] dark:text-white/60">currentStatus:</span>{' '}
                    <span className="text-[#4d5e00] dark:text-[#caf300] font-semibold">
                      &quot;Active UI Developer @ KSM&quot;
                    </span>
                  </p>
                  <p>{'};'}</p>
                </div>

                {/* Terminal Footer */}
                <div className="px-4 py-2.5 bg-[#f0ecfa] dark:bg-[#12131f] border-t-2 border-black/15 dark:border-white/10 flex items-center justify-between text-xs font-mono text-[#4a4768] dark:text-white/55">
                  <span className="flex items-center gap-1.5 text-[#4d5e00] dark:text-[#caf300] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    TypeScript · Verified
                  </span>
                  <span>UTF-8 · TSX</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Metric Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
            {HERO_METRICS.map((metric) => {
              const accentText =
                metric.accent === 'lime'
                  ? 'text-[#4d5e00] dark:text-[#caf300]'
                  : metric.accent === 'pink'
                    ? 'text-[#c9185b] dark:text-[#ff4a8d]'
                    : metric.accent === 'cyan'
                      ? 'text-[#006b75] dark:text-[#00f0ff]'
                      : 'text-[#0f1026] dark:text-white';

              const hoverBorder =
                metric.accent === 'lime'
                  ? 'hover:border-[#caf300]'
                  : metric.accent === 'pink'
                    ? 'hover:border-[#ff4a8d]'
                    : metric.accent === 'cyan'
                      ? 'hover:border-[#00f0ff]'
                      : 'hover:border-black dark:hover:border-white';

              return (
                <div
                  key={metric.id}
                  className={`p-5 rounded-2xl bg-white dark:bg-[#11121c] border-2 border-black dark:border-white/15 brutal-shadow ${hoverBorder} transition-colors flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`font-mono text-xs font-bold uppercase ${accentText}`}>
                        {metric.kicker}
                      </span>
                      {renderMetricIcon(metric.iconName, `w-5 h-5 ${accentText}`)}
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className={`font-display font-black text-4xl tabular-nums ${accentText}`}>
                        {metric.value}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#4a4768] dark:text-white/70 uppercase">
                        {metric.unit}
                      </span>
                    </div>
                  </div>
                  <p className="font-sans text-xs text-[#4a4768] dark:text-white/65 mt-2.5 leading-relaxed">
                    {metric.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
