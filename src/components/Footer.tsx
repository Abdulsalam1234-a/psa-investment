import React from 'react';
import {
  LineChart,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { ViewTab } from '../types';
import { YoutubeIcon, InstagramIcon, WhatsAppIcon, XIcon } from './BrandIcons';
import { useData } from '../context/DataContext';

interface FooterProps {
  setActiveTab: (tab: ViewTab) => void;
  onOpenAuthModal: (mode: 'login' | 'signup') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenAuthModal }) => {
  const { siteSettings, services, events } = useData();
  const leadAnalyst = siteSettings?.managementTeam?.[0];
  const primaryActiveEvent = events.find(
    e => e.status !== 'closed' && e.status !== 'archived' && e.status !== 'completed' && e.status !== 'cancelled'
  );
  const socialLinks = leadAnalyst?.socialLinks || {};

  return (
    <footer className="bg-[#0A1F44] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Col 1 & 2: Brand & Leadership */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C9A84C] text-[#0A1F44] flex items-center justify-center font-bold shadow-md overflow-hidden">
                {siteSettings?.logoUrl ? (
                  <img src={siteSettings.logoUrl} alt={siteSettings.siteTitle} className="w-full h-full object-cover" />
                ) : (
                  <LineChart className="w-6 h-6 stroke-[2.2]" />
                )}
              </div>
              <span className="font-serif font-black text-xl text-white tracking-tight">
                {siteSettings?.siteTitle ? (
                  <>
                    {siteSettings.siteTitle.split(' ')[0]}{' '}
                    <span className="text-[#C9A84C]">{siteSettings.siteTitle.split(' ').slice(1).join(' ') || 'INVESTMENT'}</span>
                  </>
                ) : (
                  <>PSA <span className="text-[#C9A84C]">INVESTMENT</span></>
                )}
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Building Wealth Through Intelligent Investments. Independent equity research,
              NGX-listed company valuation, and corporate capital advisory.
            </p>

            <div className="pt-2">
              <div className="text-xs uppercase tracking-wider font-bold text-[#C9A84C] mb-1">
                Executive Leadership
              </div>
              <div className="text-sm font-semibold text-white">
                {leadAnalyst?.fullName || 'Salami Abdullahi'}
              </div>
              <div className="text-xs text-slate-400">
                {leadAnalyst?.roleTitle || 'Founder, CEO, COO, and Chief Analyst'}
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-3">
              <a
                href={socialLinks.youtube || 'https://youtube.com/@psa_investment'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#C9A84C] hover:text-[#0A1F44] flex items-center justify-center text-slate-300 transition-all cursor-pointer"
                title="PSA Investment YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href={siteSettings?.whatsappChannelUrl || 'https://whatsapp.com/channel/0029Vb7oZ03D38CbwP1M8f0R'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#C9A84C] hover:text-[#0A1F44] flex items-center justify-center text-slate-300 transition-all cursor-pointer"
                title="WhatsApp Broadcast"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={socialLinks.twitter || 'https://x.com/salami_abdulslm'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#C9A84C] hover:text-[#0A1F44] flex items-center justify-center text-slate-300 transition-all cursor-pointer"
                title="X (Twitter) Profile"
              >
                <XIcon className="w-4 h-4" />
              </a>
              <a
                href={socialLinks.instagram || 'https://www.instagram.com/salamiabdullahia'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#C9A84C] hover:text-[#0A1F44] flex items-center justify-center text-slate-300 transition-all cursor-pointer"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://vm.tiktok.com/ZS9DNRkLa8gFE-pHYZL/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#C9A84C] hover:text-[#0A1F44] flex items-center justify-center text-slate-300 transition-all cursor-pointer"
                title="TikTok"
              >
                <span className="text-xs font-bold font-mono">TT</span>
              </a>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => {
                    setActiveTab('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('chronicle');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-[#C9A84C] font-semibold"
                >
                  PSA Transcripts (07:00 WAT)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('events');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-amber-300 font-semibold"
                >
                  {primaryActiveEvent ? primaryActiveEvent.title : 'Events & Programs'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us & Leadership
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Advisory Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('research');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Equity Research
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('videos');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  PSA Lens Videos
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('analyst-circle');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  PSA Analyst Circle
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Advisory Practice */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Practice Areas</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {services.length > 0 ? (
                services.slice(0, 6).map(svc => (
                  <li key={svc.id}>
                    <button
                      onClick={() => {
                        setActiveTab('services');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-left hover:text-white transition-colors cursor-pointer"
                    >
                      {svc.title}
                    </button>
                  </li>
                ))
              ) : (
                <li>Advisory offerings managed from backend desk</li>
              )}
            </ul>
          </div>

          {/* Col 5: Desk Contact */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Advisory Desk</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                <span>Lagos, Nigeria (Primary Capital Operations)</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <Mail className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div>
                    <span className="text-[10px] text-[#C9A84C] uppercase font-bold block">Desk</span>
                    <a
                      href={`mailto:${siteSettings?.officialEmail || 'psainvestment.ng@gmail.com'}`}
                      className="hover:text-white font-mono transition-colors"
                    >
                      {siteSettings?.officialEmail || 'psainvestment.ng@gmail.com'}
                    </a>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Founder / CEO</span>
                    <a
                      href={`mailto:${siteSettings?.ceoEmail || 'salamiabdullahi257@gmail.com'}`}
                      className="hover:text-white font-mono transition-colors text-slate-300"
                    >
                      {siteSettings?.ceoEmail || 'salamiabdullahi257@gmail.com'}
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Phone className="w-4 h-4 text-[#C9A84C] shrink-0" />
                <a
                  href={`tel:${(siteSettings?.officialPhone || '+234 706 837 1295').replace(/[^0-9+]/g, '')}`}
                  className="hover:text-white font-mono transition-colors text-xs"
                >
                  {siteSettings?.officialPhone || '+234 706 837 1295'}
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={() => onOpenAuthModal('signup')}
                className="w-full py-2 bg-[#C9A84C] hover:bg-[#B8973D] text-[#0A1F44] font-bold text-xs rounded-xl shadow transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" />
                Apply to Analyst Circle
              </button>
            </div>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-xs text-slate-500 space-y-3">
          <p className="leading-relaxed">
            <strong className="text-slate-400">Statutory Regulatory Disclaimer:</strong> Research dispatches, valuation models,
            daily market barometers, and commentaries published by PSA Investment and Founder &amp; Chief Analyst Salami Abdullahi are prepared strictly for
            independent financial intelligence and educational reference. PSA Investment is an independent market intelligence publisher and is not a registered
            broker-dealer, investment adviser, or asset manager registered with the Securities and Exchange Commission (SEC Nigeria) under the Investments and Securities Act (ISA 2007).
            Nothing herein constitutes personalized investment advice or an endorsement to buy or sell securities. Historical performance is not indicative of future returns on the Nigerian Exchange.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs pt-1 border-t border-slate-800/80">
            <button
              onClick={() => {
                setActiveTab('privacy');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#C9A84C] hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy (NDPA 2023)
            </button>
            <span className="text-slate-700">•</span>
            <button
              onClick={() => {
                setActiveTab('terms');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#C9A84C] hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service &amp; SEC Regulatory Notice
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2">
            <div>© 2026 PSA Investment. All rights reserved.</div>
            <div className="flex items-center gap-4 text-slate-400">
              <span>Lagos • Abuja • London</span>
              <span>•</span>
              <span className="text-[#C9A84C]">Institutional Independence</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
