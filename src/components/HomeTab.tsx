/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  School, 
  BookOpen, 
  Coins, 
  Building, 
  TrendingUp, 
  Globe, 
  FlaskConical, 
  ArrowRight,
  TrendingUp as TrendIcon,
  Globe2,
  Atom,
  ChevronRight,
  Calendar,
  Phone,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { AppTab, NewsItem } from '../types';
import { CAMPUS_HERO_IMAGE, NEWS_DATA, DEPARTMENTS_DATA } from '../data';

interface HomeTabProps {
  setActiveTab: (tab: AppTab) => void;
  setPreFilterCollege: (college: string) => void;
  onNewsClick: (item: NewsItem) => void;
}

export default function HomeTab({ setActiveTab, setPreFilterCollege, onNewsClick }: HomeTabProps) {
  // Strengths explainers
  const [activeStrength, setActiveStrength] = useState<string | null>(null);

  const strengthsInfo: Record<string, { title: string; subtitle: string; content: string[] }> = {
    employment: {
      title: '충북권 최상위 취업률의 비밀',
      subtitle: '체계적인 일대일 커리어 패스 및 취업 스펙 보완 가이드',
      content: [
        '역량 기반 특화 취업 포트폴리오 1:1 전담 컨설팅 지원',
        'SK하이닉스, LX세미콘 등 대기업 실무 현장 실습 및 매칭 인턴십',
        '합격 선배 멘토링 프로그램 및 면접 스피치 스킬업 특강 상시 지원',
        '취업 장려 특례금 학기당 최대 150만 원 보조 혜택'
      ]
    },
    global: {
      title: '글로벌 네트워크 (30개국 교류)',
      subtitle: '해외 우수 연계 대학과의 복수학위 및 어학연수 코스',
      content: [
        '미국, 중국, 영국, 호주 등 글로벌 명문 120여 대학과의 패스포트 자매결연',
        '해외 현지 생활까지 전액 교내 지원하는 글로벌 프론티어 단기 한 학기 파견제',
        '외국인 교환학생 멘토 프로그램 및 교내 어학 스피킹 카페 활성화',
        '글로벌 복수 학위 취득을 위한 2+2 맞춤 커리큘럼 이수 가이드 제공'
      ]
    },
    research: {
      title: '국가 지원 혁신 연구 사업 다수 선정',
      subtitle: '이차전지, 반도체 및 신소재 바이오 융합 선도 학술',
      content: [
        'LINC 3.0 산학연 시그니처 선도 육성사업 지속 최우수 등급 획득',
        '지자체-대학 기금 연계 충북 핵심 바이오-헬스케어 공유 대학 공동 교류',
        '교수-학생 매칭 테크 랩 연구 과제 학점 선이수 기회 및 연구원 특례 임명',
        '연간 정부 연구 지원금 380억 원 규모 쾌적한 전용 하드웨어 인프라 확보'
      ]
    }
  };

  const newsItems = NEWS_DATA;

  const navigateToAcademics = (college: string) => {
    setPreFilterCollege(college);
    setActiveTab('academics');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full pb-16">
      {/* Hero Section */}
      <section className="relative w-full h-[65vh] flex items-end pb-12 px-[20px] md:px-0">
        <div className="absolute inset-0 z-0 overflow-hidden md:rounded-2xl">
          <img 
            alt="Campus Hero Image" 
            className="w-full h-full object-cover transition-transform duration-10000 hover:scale-[1.03]" 
            src={CAMPUS_HERO_IMAGE}
            referrerPolicy="no-referrer"
          />
          {/* Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-2"
          >
            <span className="text-academic-gold text-xs uppercase tracking-widest font-bold flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-academic-gold animate-ping"></span>
              Cheongju University Portal
            </span>
            <h1 className="text-3xl font-extrabold font-sans text-white leading-normal md:text-5xl drop-shadow-md">
              미래를 향한 도전,<br />청주대학교
            </h1>
            <p className="text-xs text-white/80 leading-normal font-medium max-w-sm mt-1">
              배움의 깊이가 다르고 산학 강점을 고루 갖춘 중부권 선도 명문 강소대학과 만나보세요!
            </p>
          </motion.div>
          
          <div className="flex gap-4 w-full max-w-md">
            <button 
              onClick={() => { setActiveTab('admissions'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex-1 bg-cju-deep-blue text-white rounded-xl py-3.5 px-4 font-sans text-sm font-bold text-center hover:bg-cju-bright-blue transition-all shadow-lg border border-transparent active:scale-[0.98]"
              id="hero-admissions-btn"
            >
              입학안내
            </button>
            <button 
              onClick={() => { setActiveTab('life'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex-1 border border-white/40 text-white rounded-xl py-3.5 px-4 font-sans text-sm font-bold text-center hover:bg-white/10 transition-all backdrop-blur-md active:scale-[0.98]"
              id="hero-tour-btn"
            >
              캠퍼스 투어
            </button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="px-[20px] py-10 bg-white border-y border-soft-gray md:px-0">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-4 md:grid-cols-4 md:px-8">
          <div 
            onClick={() => { setActiveTab('admissions'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex flex-col items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-14 h-14 bg-soft-gray rounded-full flex items-center justify-center shadow-sm text-cju-deep-blue group-hover:bg-cju-deep-blue group-hover:text-white transition-all transform group-hover:-translate-y-1">
              <School className="h-6 w-6 stroke-[1.5]" />
            </div>
            <span className="font-sans text-xs font-bold text-ink-black/80 group-hover:text-cju-bright-blue transition-colors">입학안내</span>
          </div>

          <div 
            onClick={() => { setActiveTab('life'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex flex-col items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-14 h-14 bg-soft-gray rounded-full flex items-center justify-center shadow-sm text-cju-deep-blue group-hover:bg-cju-deep-blue group-hover:text-white transition-all transform group-hover:-translate-y-1">
              <BookOpen className="h-6 w-6 stroke-[1.5]" />
            </div>
            <span className="font-sans text-xs font-bold text-ink-black/80 group-hover:text-cju-bright-blue transition-colors">학사안내</span>
          </div>

          <div 
            onClick={() => { setActiveTab('admissions'); setTimeout(() => {
              const el = document.getElementById('scholarships-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100); }}
            className="flex flex-col items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-14 h-14 bg-soft-gray rounded-full flex items-center justify-center shadow-sm text-cju-deep-blue group-hover:bg-cju-deep-blue group-hover:text-white transition-all transform group-hover:-translate-y-1">
              <Coins className="h-6 w-6 stroke-[1.5]" />
            </div>
            <span className="font-sans text-xs font-bold text-ink-black/80 group-hover:text-cju-bright-blue transition-colors">장학제도</span>
          </div>

          <div 
            onClick={() => { setActiveTab('life'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex flex-col items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-14 h-14 bg-soft-gray rounded-full flex items-center justify-center shadow-sm text-cju-deep-blue group-hover:bg-cju-deep-blue group-hover:text-white transition-all transform group-hover:-translate-y-1">
              <Building className="h-6 w-6 stroke-[1.5]" />
            </div>
            <span className="font-sans text-xs font-bold text-ink-black/80 group-hover:text-cju-bright-blue transition-colors">대학생활</span>
          </div>
        </div>
      </section>

      {/* University Strengths */}
      <section className="px-[20px] py-12 max-w-7xl mx-auto w-full md:px-8">
        <div className="flex flex-col gap-1 mb-6">
          <span className="text-[10px] font-bold text-academic-gold uppercase tracking-wider">CJU Excellence Achievements</span>
          <h2 className="text-xl font-bold font-sans text-cju-deep-blue">청주대학교의 경쟁력</h2>
        </div>
        
        <div className="flex flex-col gap-4">
          {/* Card 1: Employment */}
          <div 
            onClick={() => setActiveStrength(activeStrength === 'employment' ? null : 'employment')}
            className={`cursor-pointer bg-white rounded-2xl p-6 shadow-sm flex items-center justify-between border-l-4 border-cju-bright-blue hover:shadow-md transition-all ${activeStrength === 'employment' ? 'ring-2 ring-cju-bright-blue/30 scale-[1.01]' : ''}`}
            id="strength-employment-card"
          >
            <div className="flex-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 text-[10px] font-bold text-academic-gold border border-amber-100 mb-1.5">취업률</span>
              <h3 className="text-lg font-bold text-cju-deep-blue font-sans">충북권 최상위</h3>
              <p className="text-xs text-on-surface-variant mt-1">체계적인 진로 및 우수 취업 지원 특화 프로그램</p>
            </div>
            <div className="text-cju-bright-blue/20 shrink-0">
              <TrendingUp className="h-12 w-12 stroke-[1.2]" />
            </div>
          </div>

          {/* Expanded Strength Detail */}
          {activeStrength === 'employment' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-slate-50 border border-slate-200/60 rounded-xl p-5"
            >
              <h4 className="text-xs font-extrabold text-cju-deep-blue mb-2.5">{strengthsInfo.employment.title}</h4>
              <p className="text-xs text-slate-500 mb-4">{strengthsInfo.employment.subtitle}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {strengthsInfo.employment.content.map((item, index) => (
                  <div key={index} className="flex gap-2 text-xs text-on-surface-variant">
                    <span className="text-cju-bright-blue font-bold shrink-0">✓</span>
                    <span className="leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Card 2: Global */}
            <div 
              onClick={() => setActiveStrength(activeStrength === 'global' ? null : 'global')}
              className={`cursor-pointer bg-white rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-all h-[160px] ${activeStrength === 'global' ? 'ring-2 ring-cju-bright-blue/30 scale-[1.01]' : ''}`}
              id="strength-global-card"
            >
              <div className="flex justify-between items-start text-cju-deep-blue">
                <Globe2 className="h-9 w-9 stroke-[1.5] text-cju-bright-blue" />
                <span className="inline-block px-2 py-0.5 rounded-full bg-sky-50 text-[9.5px] font-bold text-cju-bright-blue border border-sky-100">Global</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-cju-deep-blue leading-snug font-sans">글로벌 네트워크</h3>
                <p className="text-xs text-on-surface-variant mt-1.5">전 세계 30개 국가 120개 자매 대학 교류</p>
              </div>
            </div>

            {/* Card 3: Research */}
            <div 
              onClick={() => setActiveStrength(activeStrength === 'research' ? null : 'research')}
              className={`cursor-pointer bg-cju-deep-blue rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all h-[160px] text-white ${activeStrength === 'research' ? 'ring-2 ring-white/30 scale-[1.01]' : ''}`}
              id="strength-research-card"
            >
              <div className="flex justify-between items-start">
                <Atom className="h-9 w-9 stroke-[1.5] text-academic-gold" />
                <span className="inline-block px-2 py-0.5 rounded-full bg-amber-500/10 text-[9.5px] font-bold text-academic-gold border border-amber-550/20">R&D</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white leading-snug font-sans">혁신 연구 역량 강화</h3>
                <p className="text-xs text-white/80 mt-1.5">LINC 3.0 등 다수 정부 재원 지원 사업 선정</p>
              </div>
            </div>
          </div>

          {/* Expanded Global Detail */}
          {activeStrength === 'global' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-slate-50 border border-slate-200/60 rounded-xl p-5"
            >
              <h4 className="text-xs font-extrabold text-cju-deep-blue mb-2.5">{strengthsInfo.global.title}</h4>
              <p className="text-xs text-slate-500 mb-4">{strengthsInfo.global.subtitle}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {strengthsInfo.global.content.map((item, index) => (
                  <div key={index} className="flex gap-2 text-xs text-on-surface-variant">
                    <span className="text-cju-bright-blue font-bold shrink-0">✓</span>
                    <span className="leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Expanded Research Detail */}
          {activeStrength === 'research' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-slate-50 border border-slate-200/60 rounded-xl p-5"
            >
              <h4 className="text-xs font-extrabold text-cju-deep-blue mb-2.5">{strengthsInfo.research.title}</h4>
              <p className="text-xs text-slate-500 mb-4">{strengthsInfo.research.subtitle}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {strengthsInfo.research.content.map((item, index) => (
                  <div key={index} className="flex gap-2 text-xs text-on-surface-variant">
                    <span className="text-academic-gold font-bold shrink-0">✓</span>
                    <span className="leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* College Horizontal Carousel */}
      <section className="py-12 bg-slate-50 overflow-hidden border-y border-soft-gray">
        <div className="max-w-7xl mx-auto px-[20px] md:px-8 flex justify-between items-end mb-6">
          <div>
            <span className="text-[10px] font-bold text-cju-bright-blue uppercase tracking-wider block mb-0.5">Academic Departments</span>
            <h2 className="text-xl font-bold font-sans text-cju-deep-blue">단과대학 안내</h2>
          </div>
          <button 
            onClick={() => navigateToAcademics('')}
            className="text-xs text-cju-bright-blue flex items-center font-bold hover:underline"
            id="all-colleges-link"
          >
            전체보기 
            <ChevronRight className="h-4 w-4 ml-0.5" />
          </button>
        </div>

        <div className="flex overflow-x-auto no-scrollbar gap-4 px-[20px] md:px-8 pb-4 scroll-smooth snap-x select-none">
          {/* College Card 1 */}
          <div 
            onClick={() => navigateToAcademics('인문사회대학')}
            className="snap-start shrink-0 w-64 md:w-80 bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100 hover:border-cju-bright-blue/30 cursor-pointer hover:shadow-md transition-all group"
            id="college-humanities-card"
          >
            <div className="h-32 md:h-40 w-full overflow-hidden relative">
              <img 
                alt="Humanities" 
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKB35YeUywVKIYHTmQEBGcuRsc7H7cfF9okpd8JUlseB12AjUUylAFNsX7JZ4eEm3MZUhf0Wl40y1lBZ9KnaAKV80arGgMFZGjVYej-V06C9i8Ez5TfdiK2qocTTSQB2vhVx6CxBTk1spczIkJJZ8Y9q4--R6Zx-SYRWHN2GNydzG1pViEulS_o5-Nr1iOlvPI6mQlwO8o10sHfK9moryaBsdmxE77KaYSbpsnD3CwHyEaZtUGJXpHOKAir_Yayh0HY1CU1lyW7-o"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
            <div className="p-5">
              <div className="inline-block px-2.5 py-0.5 bg-slate-100 rounded-full text-[9.5px] font-bold text-on-surface-variant mb-2 border border-slate-200">
                인문사회대학
              </div>
              <h3 className="text-sm font-bold text-ink-black group-hover:text-cju-bright-blue transition-colors font-sans">시대의 흐름을 읽는 지성</h3>
              <p className="text-[10.5px] text-slate-400 mt-1 lines-2 leading-relaxed">언어, 문화콘텐츠, 홍보 및 융합 미디어 선도</p>
            </div>
          </div>

          {/* College Card 2 */}
          <div 
            onClick={() => navigateToAcademics('공과대학')}
            className="snap-start shrink-0 w-64 md:w-80 bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100 hover:border-cju-bright-blue/30 cursor-pointer hover:shadow-md transition-all group"
            id="college-engineering-card"
          >
            <div className="h-32 md:h-40 w-full overflow-hidden relative">
              <img 
                alt="Engineering" 
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWaQ6xOR2AKe1p1FD7r49bvJLqHuEDwdmtkuadsCzeUkjMIQ1bqE6LQdrdsap_AiyOI4ZlUo1Kz3t6zxqF0qloXVP34VpjgRes8jOLb8JXklF1c1xmdEe4ZuKZ75heLM0vJRy0O8X8Vfr5GQzfgCyqxcQ82nAzkKUwjJnB3Ot3XcJ3HDhVU_Xqb8mzttjfMLh5Ni3ebYas_0UivrtoNku5SIZt2h8kh7cp0OG2tqmHOPTD0a1M6xaGa0xaNcTWdruC8jX7QTIBOEE"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
            <div className="p-5">
              <div className="inline-block px-2.5 py-0.5 bg-slate-100 rounded-full text-[9.5px] font-bold text-on-surface-variant mb-2 border border-slate-200">
                공과대학
              </div>
              <h3 className="text-sm font-bold text-ink-black group-hover:text-cju-bright-blue transition-colors font-sans">미래 산업을 이끄는 기술</h3>
              <p className="text-[10.5px] text-slate-400 mt-1 lines-2 leading-relaxed">소프트웨어, 고집적 반도체 및 첨단 ICT 리더</p>
            </div>
          </div>

          {/* College Card 3 */}
          <div 
            onClick={() => navigateToAcademics('예술대학')}
            className="snap-start shrink-0 w-64 md:w-80 bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100 hover:border-cju-bright-blue/30 cursor-pointer hover:shadow-md transition-all group"
            id="college-arts-card"
          >
            <div className="h-32 md:h-40 w-full overflow-hidden relative">
              <img 
                alt="Arts" 
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQOOLBjwru5V_8C9CjwOuTTvf5YLLqWPND1i_mpq8vwE2jl2OrHV15JqxkiTqJdjGCO2Unyn1E3pdB9rRIc-aK0QzoQVwEsFVhUFEDqB7JfbK61R7k9iz0y4L1RVc1Pw6wIM6HCEZOydZ5CooUaz8tk2326cZCBef1KoDSKlUf2sPX0RmH7P6k8pzzKZV6SHDbs_JNdog4omLLB2siKYDDjC4bYmL4hnnl4QJ4jrtBkMglZqrkvQjzmvB4WQbDCZItnsCTJTl4Dag"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
            <div className="p-5">
              <div className="inline-block px-2.5 py-0.5 bg-slate-100 rounded-full text-[9.5px] font-bold text-on-surface-variant mb-2 border border-slate-200">
                예술대학
              </div>
              <h3 className="text-sm font-bold text-ink-black group-hover:text-cju-bright-blue transition-colors font-sans">창의적인 예술 인재 양성</h3>
              <p className="text-[10.5px] text-slate-400 mt-1 lines-2 leading-relaxed font-sans">브랜딩, 글로벌 어워드 수상, 미래 모빌리티 디자인</p>
            </div>
          </div>
        </div>
      </section>

      {/* News & Notices */}
      <section className="px-[20px] py-12 max-w-7xl mx-auto w-full md:px-8">
        <div className="flex flex-col gap-1 mb-6">
          <span className="text-[10px] font-bold text-academic-gold uppercase tracking-wider block">Institutional Official Feed</span>
          <h2 className="text-xl font-bold font-sans text-cju-deep-blue">청주대학교 소식</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {newsItems.slice(0, 2).map((news) => (
            <div 
              key={news.id} 
              onClick={() => onNewsClick(news)}
              className="bg-white rounded-xl shadow-sm border border-slate-100 hover:border-cju-bright-blue/30 overflow-hidden flex cursor-pointer hover:shadow-md transition-all h-[130px] group"
              id={`news-card-${news.id}`}
            >
              <div className="w-1/3 overflow-hidden relative">
                <img 
                  alt={news.title} 
                  className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500" 
                  src={news.imageUrl}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-2/3 p-4 flex flex-col justify-center">
                <span className={`inline-block self-start text-[9px] font-bold px-2 py-0.5 rounded-full border mb-1 bg-white ${
                  news.category === '공지사항' 
                    ? 'text-academic-gold border-amber-100 text-amber-600' 
                    : 'text-cju-bright-blue border-sky-100 text-sky-650'
                }`}>
                  {news.category}
                </span>
                <h3 className="text-xs font-bold text-ink-black line-clamp-2 leading-snug group-hover:text-cju-bright-blue transition-colors font-sans">{news.title}</h3>
                <div className="flex items-center gap-1.5 text-[9.5px] text-slate-450 mt-2 font-mono">
                  <Calendar className="h-3 w-3" />
                  <span>{news.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Campus Quick Stats / Dynamic Widget Row */}
      <section className="bg-cju-bright-blue py-10 text-white border-y border-cju-deep-blue/40">
        <div className="max-w-7xl mx-auto px-[20px] md:px-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <span className="block text-2xl font-black text-academic-gold font-mono mb-1">79년</span>
            <span className="text-[11px] text-white/80 uppercase font-bold tracking-wider">유구한 교육 역사</span>
          </div>
          <div>
            <span className="block text-2xl font-black text-academic-gold font-mono mb-1">12,000+ 명</span>
            <span className="text-[11px] text-white/80 uppercase font-bold tracking-wider">재학 인풋 스케일</span>
          </div>
          <div>
            <span className="block text-2xl font-black text-academic-gold font-mono mb-1">79.2%</span>
            <span className="text-[11px] text-white/80 uppercase font-bold tracking-wider">특화장학 수혜율</span>
          </div>
          <div>
            <span className="block text-2xl font-black text-academic-gold font-mono mb-1">380억 원</span>
            <span className="text-[11px] text-white/80 uppercase font-bold tracking-wider">정부지원 국고 확보</span>
          </div>
        </div>
      </section>

      {/* Map Address & Contact Center widget */}
      <section className="px-[20px] py-12 max-w-7xl mx-auto w-full md:px-8 bg-white border-b border-soft-gray">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-xs font-bold text-cju-deep-blue uppercase tracking-widest mb-3">종합 교무 행정 상담처</h4>
            <div className="space-y-2 text-xs text-on-surface-variant">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cju-bright-blue shrink-0" />
                <span>대표전화: 043-229-8114</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cju-bright-blue shrink-0" />
                <span>입학홍보처 직통: 043-229-8030</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-academic-gold shrink-0" />
                <span className="leading-tight">충청북도 청주시 청원구 대성로 298 (우: 28503)</span>
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-bold text-cju-deep-blue uppercase tracking-widest mb-3">기관 연계 지원 포털</h4>
            <div className="flex flex-col gap-2">
              <a 
                href="https://www.cju.ac.kr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg bg-soft-gray px-4 py-2.5 text-xs font-semibold text-ink-black/80 hover:bg-slate-200 transition-colors"
              >
                <span>청주대학교 공식 대표 홈페이지</span>
                <ExternalLink className="h-3.5 w-3.5 text-cju-bright-blue" />
              </a>
              <a 
                href="https://m.cju.ac.kr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg bg-soft-gray px-4 py-2.5 text-xs font-semibold text-ink-black/80 hover:bg-slate-200 transition-colors"
                id="cju-mobile-home-link"
              >
                <span>학내 모바일 지식 종합 정보망</span>
                <ExternalLink className="h-3.5 w-3.5 text-cju-bright-blue" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-cju-deep-blue uppercase tracking-widest mb-3">설립자 영정 숭모 기념</h4>
            <p className="text-[10.5px] leading-relaxed text-slate-450 italic">
              "청석학원은 나라의 발전과 민족 구제의 첩경은 교육에 있음을 깨달아 1924년 한강 이남 최초로 설립한 민족 사학입니다. 구국의 인재를 양성하는 학학의 성전을 일궈 갑니다."
            </p>
          </div>
        </div>
      </section>

      {/* General Institutional Footer included within tab to permit scroll-in */}
      <footer className="bg-slate-100 flex flex-col items-center gap-4 px-[20px] py-10 text-center w-full border-t border-soft-gray">
        <div className="font-headline-sm text-sm font-black text-cju-deep-blue tracking-wide">
          Cheongju University (청주대학교)
        </div>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] mb-2 font-medium">
          <button onClick={() => alert('개인정보처리방침 안내: 청주대학교는 이용자의 어떠한 실제 개인정보도 승인 없이 수집하지 않습니다.')} className="text-on-surface-variant hover:text-academic-gold transition-colors">Privacy Policy</button>
          <span className="text-slate-300">|</span>
          <button onClick={() => setActiveTab('life')} className="text-on-surface-variant hover:text-academic-gold transition-colors">Directions</button>
          <span className="text-slate-300">|</span>
          <a href="mailto:admission@cju.ac.kr" className="text-on-surface-variant hover:text-academic-gold transition-colors">Contact Us</a>
        </div>
        <div className="text-[10px] text-slate-500 leading-normal font-sans">
          충청북도 청주시 청원구 대성로 298 (내덕동)<br />
          대표 전화번호: 043-229-8114 / 입학 상담 대표처: 043-229-8030
        </div>
        <div className="text-[9.5px] text-slate-400 font-mono mt-1">
          &copy; 2024 Cheongju University. All Rights Reserved. Realized and coded for AI Studio.
        </div>
      </footer>
    </div>
  );
}
