/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, Search, X, School, BookOpen, Compass, Sparkles, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DEPARTMENTS_DATA, NEWS_DATA, TOUR_LOCATIONS_DATA } from '../data';
import { AppTab } from '../types';

interface TopAppBarProps {
  setActiveTab: (tab: AppTab) => void;
  setPreFilterCollege: (college: string) => void;
  onNewsClick: (item: any) => void;
  onLocationClick: (loc: any) => void;
}

export default function TopAppBar({ 
  setActiveTab, 
  setPreFilterCollege, 
  onNewsClick, 
  onLocationClick 
}: TopAppBarProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Filter content based on search query
  const searchResults = () => {
    if (!query.trim()) return { depts: [], news: [], tours: [] };
    const q = query.toLowerCase();

    const depts = DEPARTMENTS_DATA.filter(d => 
      d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q) || d.tags.some(t => t.toLowerCase().includes(q))
    );

    const news = NEWS_DATA.filter(n =>
      n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    );

    const tours = TOUR_LOCATIONS_DATA.filter(t =>
      t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
    );

    return { depts, news, tours };
  };

  const results = searchResults();
  const hasResults = results.depts.length > 0 || results.news.length > 0 || results.tours.length > 0;

  const handleResultClick = (type: 'dept' | 'news' | 'tour', item: any) => {
    setIsSearchOpen(false);
    setQuery('');

    if (type === 'dept') {
      setPreFilterCollege(item.college);
      setActiveTab('academics');
      // Highlight slightly or scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (type === 'news') {
      onNewsClick(item);
    } else if (type === 'tour') {
      onLocationClick(item);
    }
  };

  const handleMenuClick = (tab: AppTab, filter: string = '') => {
    setIsMenuOpen(false);
    setPreFilterCollege(filter);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-soft-gray flex justify-between items-center w-full px-[20px] h-16 shadow-sm">
        {/* Left Drawer Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="text-cju-deep-blue hover:bg-soft-gray transition-colors rounded-full p-2 flex items-center justify-center"
          title="메뉴"
          id="menu-trigger-btn"
        >
          <Menu className="h-5.5 w-5.5" />
        </button>

        {/* Title */}
        <div 
          onClick={() => { setActiveTab('home'); setPreFilterCollege(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="font-sans text-base font-extrabold text-cju-deep-blue cursor-pointer tracking-wider select-none hover:opacity-90 flex items-center gap-2"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpJvPZbjkRomZS-Axoc9Yj1DnizZJ10fFgEvFV0_FZPqx_rThRcUOj5aq5ferhj6M54fx_ZypXahiPhg_eSkof_G18mthUHrM9nk1bp7g55MzVN1zZJXFSHGiS7-8ZlaaKKBB7R4TedEAleDff4xBbP46pctIyMaPbePZLc2oevmcw-EjHAroKVQY7PCZ-yH-SgS0nSnzbX8Jl1T5q6zPHCGVzsr-6afSwrPW3JYH02-8Rnqnc77G0oTXQvIFP7HCWoH-MgOarXBo"
            alt="Logo"
            className="h-6 w-6 rounded-full object-cover shrink-0" 
            referrerPolicy="no-referrer"
          />
          <span>Cheongju University</span>
        </div>

        {/* Active Search Button */}
        <button 
          onClick={() => setIsSearchOpen(true)}
          className="text-cju-deep-blue hover:bg-soft-gray transition-colors rounded-full p-2 flex items-center justify-center"
          title="검색"
          id="search-trigger-btn"
        >
          <Search className="h-5.5 w-5.5" />
        </button>
      </header>

      {/* Slide out Sidebar Menu Panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col justify-between"
            >
              <div>
                {/* Header panel */}
                <div className="bg-cju-deep-blue p-6 text-white flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                      <GraduationCap className="h-5 w-5 text-academic-gold" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black truncate max-w-[150px] leading-tight">Cheongju Univ.</h4>
                      <span className="text-[9px] text-white/60 font-mono tracking-widest uppercase">Portal menu</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/25 transition-colors"
                    id="close-menu-panel-btn"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Navigation Items list */}
                <div className="p-4 space-y-1">
                  <span className="px-3 text-[9px] font-bold text-slate-400 block uppercase tracking-wider mb-2">교내 주요 정보망</span>
                  
                  <button 
                    onClick={() => handleMenuClick('home')}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold text-ink-black flex items-center gap-3.5 hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all"
                  >
                    <School className="h-4.5 w-4.5 text-cju-bright-blue shrink-0" />
                    <span>메인 홈 포털</span>
                  </button>

                  <button 
                    onClick={() => handleMenuClick('admissions')}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold text-ink-black flex items-center gap-3.5 hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all"
                  >
                    <BookOpen className="h-4.5 w-4.5 text-cju-bright-blue shrink-0" />
                    <span>입학 지원 센터</span>
                  </button>

                  <button 
                    onClick={() => handleMenuClick('academics')}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold text-ink-black flex items-center gap-3.5 hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all"
                  >
                    <GraduationCap className="h-4.5 w-4.5 text-cju-bright-blue shrink-0" />
                    <span>단과대학 전공 안내</span>
                  </button>

                  <button 
                    onClick={() => handleMenuClick('life')}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold text-ink-black flex items-center gap-3.5 hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all"
                  >
                    <Compass className="h-4.5 w-4.5 text-cju-bright-blue shrink-0" />
                    <span>캠퍼스 투어 & 라이프</span>
                  </button>

                  <div className="h-[1px] bg-slate-100 my-4" />

                  <span className="px-3 text-[9px] font-bold text-slate-400 block uppercase tracking-wider mb-2">단과대학 바로 가기</span>
                  <button 
                    onClick={() => handleMenuClick('academics', '인문사회대학')}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs text-on-surface-variant flex items-center justify-between hover:bg-slate-50/75 border border-transparent hover:border-slate-100/50 transition-all"
                  >
                    <span>인문사회대학</span>
                    <ChevronRight className="h-3 w-3 text-slate-350" />
                  </button>

                  <button 
                    onClick={() => handleMenuClick('academics', '공과대학')}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs text-on-surface-variant flex items-center justify-between hover:bg-slate-50/75 border border-transparent hover:border-slate-100/50 transition-all"
                  >
                    <span>공과대학</span>
                    <ChevronRight className="h-3 w-3 text-slate-350" />
                  </button>

                  <button 
                    onClick={() => handleMenuClick('academics', '예술대학')}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs text-on-surface-variant flex items-center justify-between hover:bg-slate-50/75 border border-transparent hover:border-slate-100/50 transition-all"
                  >
                    <span>예술대학</span>
                    <ChevronRight className="h-3 w-3 text-slate-350" />
                  </button>
                </div>
              </div>

              {/* Bottom Info */}
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <span className="text-[10px] font-bold text-cju-deep-blue uppercase tracking-widest block mb-1">Cheongju University</span>
                <p className="text-[9.5px] text-slate-400 leading-normal">한강 이남 최초 설립 민족사학</p>
                <span className="text-[9px] text-slate-400 mt-2 block font-mono">APP V1.1 Code base</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Interactive Search Overlay Dialog */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 mb-20">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setIsSearchOpen(false); setQuery(''); }}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Container Dialog */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Input header */}
              <div className="p-4 border-b border-soft-gray flex items-center gap-3">
                <Search className="h-5 w-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="지망학과, 가이드 공지, 캠퍼스스팟 검색..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-sm text-ink-black focus:outline-none"
                  id="top-search-query-input"
                  autoFocus
                />
                <button 
                  onClick={() => { setIsSearchOpen(false); setQuery(''); }}
                  className="rounded-full hover:bg-soft-gray p-1.5 transition-colors text-slate-400"
                  id="close-search-overlay-btn"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Search outcomes board */}
              <div className="p-4 max-h-[60vh] overflow-y-auto no-scrollbar">
                {query.trim() ? (
                  hasResults ? (
                    <div className="space-y-4 text-left">
                      {/* Dept outcomes */}
                      {results.depts.length > 0 && (
                        <div>
                          <span className="text-[9px] font-black tracking-widest text-[#00315A] uppercase border-l-2 border-cju-bright-blue pl-2 block mb-2 font-mono">가이드 전공 학과목 ({results.depts.length})</span>
                          <div className="space-y-1.5">
                            {results.depts.map(dept => (
                              <button
                                key={dept.id}
                                onClick={() => handleResultClick('dept', dept)}
                                className="w-full text-left rounded-lg bg-slate-50 border border-transparent hover:border-cju-bright-blue/30 px-3 py-2 text-xs font-bold text-ink-black flex items-center justify-between transition-all"
                              >
                                <span>{dept.name} <span className="font-normal text-[10px] text-slate-400">({dept.college})</span></span>
                                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* News outcomes */}
                      {results.news.length > 0 && (
                        <div>
                          <span className="text-[9px] font-black tracking-widest text-[#00315A] uppercase border-l-2 border-academic-gold pl-2 block mb-2 font-mono">뉴스 공지 사항 ({results.news.length})</span>
                          <div className="space-y-1.5">
                            {results.news.map(n => (
                              <button
                                key={n.id}
                                onClick={() => handleResultClick('news', n)}
                                className="w-full text-left rounded-lg bg-slate-50 border border-transparent hover:border-academic-gold/30 px-3 py-2 text-xs font-bold text-ink-black flex items-center justify-between transition-all"
                              >
                                <span className="truncate pr-4">{n.title}</span>
                                <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tour locations outcomes */}
                      {results.tours.length > 0 && (
                        <div>
                          <span className="text-[9px] font-black tracking-widest text-[#00315A] uppercase border-l-2 border-sky-400 pl-2 block mb-2 font-mono">캠퍼스 로케이션 명소 ({results.tours.length})</span>
                          <div className="space-y-1.5">
                            {results.tours.map(t => (
                              <button
                                key={t.id}
                                onClick={() => handleResultClick('tour', t)}
                                className="w-full text-left rounded-lg bg-slate-50 border border-transparent hover:border-sky-450/30 px-3 py-2 text-xs font-bold text-ink-black flex items-center justify-between transition-all"
                              >
                                <span>{t.name}</span>
                                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="py-8 text-center text-slate-400 font-sans">
                      <p className="text-xs">이름이나 설명에 "{query}" 키워드가 포함된 결과를 찾지 못했습니다.</p>
                      <span className="text-[10px] text-slate-400 mt-1 block leading-normal">다른 학과(예: 컴공, 디자인)나 정보를 검색해 보세요.</span>
                    </div>
                  )
                ) : (
                  <div className="text-left space-y-4 py-2">
                    <span className="text-[9px] font-black tracking-widest text-slate-400 uppercase leading-none block font-mono">신속 추천 검색어</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['컴퓨터공학과', '시각디자인', '반도체공학', '학위수여식', '장학금', '본관'].map((word) => (
                        <button
                          key={word}
                          onClick={() => setQuery(word)}
                          className="rounded-full bg-slate-100 border border-slate-150 px-3.5 py-1 text-xs hover:border-cju-bright-blue hover:bg-sky-50 transition-all font-semibold text-on-surface-variant text-slate-500"
                        >
                          {word}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

// Inline sub components
function ChevronRight(props: any) {
  return (
    <svg 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      viewBox="0 0 24 24" 
      className={props.className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}
