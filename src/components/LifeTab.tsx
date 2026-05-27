/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Info, Compass, Award, Building, Sparkles, Navigation } from 'lucide-react';
import { TourLocation } from '../types';
import { TOUR_LOCATIONS_DATA } from '../data';

interface LifeTabProps {
  onLocationClick: (loc: TourLocation) => void;
}

export default function LifeTab({ onLocationClick }: LifeTabProps) {
  const [selectedLocation, setSelectedLocation] = useState<TourLocation>(TOUR_LOCATIONS_DATA[0]);

  const campusFacilities = [
    {
      name: '우암 마당 기숙사 (우암학사)',
      capacity: '남녀 기숙동 총 1,800명 수용',
      desc: '초고속 무선 와이파이망, 전동 무인 택배함, 학생 전용 세탁실, 피트니스 룸 및 다국적 조식 카페테리아'
    },
    {
      name: '중앙 복합 도서관',
      capacity: '장서 100만 권 및 최첨단 미디어룸',
      desc: '개별 캡슐 스터디룸, 대규모 VR 코딩 세미나 룸, 스낵 자동 무인화 창고, 24시간 연중무휴 개방 스터디 파크'
    },
    {
      name: '대강당 및 종합 융합 아틀리에',
      capacity: '예술대학 전용 대규모 창작실 및 콘서트홀',
      desc: '3D 프린팅 스페이스, 초정밀 프레스 금형 기기, 개인 창작 전용 워크스테이션 인프라 및 외벽 갤러리 전시공간'
    }
  ];

  const clubs = [
    { title: 'FC 대성 (축구 동아리)', type: '스포츠 / 체육', desc: '충북권 대학 아마추어 축구 연맹 우승에 빛나는 역사 깊은 축구 클럽' },
    { title: '블랙 오닉스 (밴드 동아리)', type: '예술 / 공연', desc: '매년 대동제 축제 헤드라이너 및 청주 성안길 버스킹을 주도하는 락 밴드' },
    { title: 'CJU ALGO (코딩 스터디)', type: '학술 / IT', desc: '국내 대기업 코딩테스트 통과 및 인공지능 해커톤 수상을 목적으로 스터디하는 학술반' }
  ];

  return (
    <div className="flex flex-col w-full px-[20px] py-8 max-w-7xl mx-auto md:px-8">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-cju-deep-blue to-academic-gold p-6 md:p-10 text-white mb-8 shadow-md">
        <span className="text-[10px] font-bold text-academic-gold uppercase tracking-widest block mb-1">CJU Beautiful Campus Life</span>
        <h1 className="text-2xl font-extrabold font-sans">캠퍼스 라이프 및 캠퍼스 투어</h1>
        <p className="text-xs text-white/85 leading-normal max-w-lg mt-1.5 font-medium">
          역사적인 무대에서 친구들과 함께 호흡하며 영감을 나누는 대학 생활의 모든 것
        </p>
      </div>

      {/* Main Grid: interactive Tour map detail along with locations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10 items-start">
        {/* Left Interactive Panel: Campus Locations */}
        <div className="lg:col-span-1 space-y-4">
          <div className="border-l-4 border-cju-bright-blue pl-3 mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cju-deep-blue font-sans">교내 명지 포토존 리스트</h2>
            <p className="text-[11px] text-on-surface-variant font-medium">원하시는 캠퍼스 장소를 선택해 자세한 구조와 특징을 즐기십시오.</p>
          </div>

          <div className="space-y-2.5">
            {TOUR_LOCATIONS_DATA.map((loc) => (
              <div
                key={loc.id}
                onClick={() => setSelectedLocation(loc)}
                className={`cursor-pointer rounded-xl border p-4 bg-white hover:border-cju-bright-blue/30 hover:shadow-sm transition-all flex items-center gap-3 ${
                  selectedLocation.id === loc.id
                    ? 'border-cju-bright-blue bg-blue-50/5 ring-1 ring-cju-bright-blue/10'
                    : 'border-slate-150'
                }`}
                id={`tour-btn-${loc.id}`}
              >
                <div className="h-12 w-12 rounded-lg overflow-hidden shrink-0">
                  <img
                    src={loc.imageUrl}
                    alt={loc.name}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <h3 className="text-xs font-bold text-ink-black/95 truncate font-sans">{loc.name}</h3>
                  <span className="text-[10px] text-slate-400 block truncate mt-0.5">{loc.locationInCampus}</span>
                </div>
                <Navigation className={`h-4 w-4 shrink-0 transition-colors ${selectedLocation.id === loc.id ? 'text-cju-bright-blue animate-pulse' : 'text-slate-300'}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Detail Board - Active Location */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-150 bg-white shadow-md overflow-hidden flex flex-col">
            {/* Visual Header */}
            <div className="relative h-60 w-full md:h-80 overflow-hidden group">
              <img
                src={selectedLocation.imageUrl}
                alt={selectedLocation.name}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 text-white text-left">
                <span className="inline-flex items-center gap-1 text-[9.5px] font-bold text-academic-gold uppercase tracking-widest mb-1.5 font-sans">
                  <Compass className="h-3 w-3" />
                  청주대학교 가이드스팟
                </span>
                <h3 className="text-lg font-extrabold font-sans text-white drop-shadow-sm leading-tight md:text-xl">
                  {selectedLocation.name}
                </h3>
              </div>
              <button
                onClick={() => onLocationClick(selectedLocation)}
                className="absolute top-4 right-4 rounded-full bg-white/20 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-[10px] font-bold text-white hover:bg-white/40 active:scale-[0.98] transition-all flex items-center gap-1 shadow-md"
                id="tour-fullview-btn"
              >
                <Navigation className="h-3 w-3" />
                현장 카드 열기
              </button>
            </div>

            {/* Description contents */}
            <div className="p-6 md:p-8 text-left space-y-6">
              <div>
                <span className="text-[10px] font-extrabold text-cju-deep-blue uppercase tracking-widest block mb-2 font-sans">시설 입지 및 설명</span>
                <p className="text-xs leading-relaxed text-ink-black/90 font-sans whitespace-pre-line">
                  {selectedLocation.description}
                </p>
              </div>

              {selectedLocation.locationInCampus && (
                <div className="rounded-lg bg-soft-gray p-3.5 text-xs text-on-surface-variant flex gap-2">
                  <MapPin className="h-4 w-4 text-cju-bright-blue shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-cju-deep-blue block mb-0.5">캠퍼스 입지 경로</span>
                    <span>{selectedLocation.locationInCampus}</span>
                  </div>
                </div>
              )}

              {/* Highlights Bullet List */}
              <div>
                <span className="text-[10px] font-extrabold text-cju-deep-blue uppercase tracking-widest block mb-2.5 font-sans flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-academic-gold" />
                  스팟 특징 목록 (Highlights)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedLocation.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-lg border border-soft-gray p-3 text-xs text-on-surface-variant bg-slate-50/50">
                      <span className="font-mono font-bold text-cju-bright-blue shrink-0">0{i + 1}</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Facilities and Campus Life Subsections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 border-t border-slate-200/80 pt-10 text-left">
        {/* Core Facilities Guide */}
        <div className="lg:col-span-2 space-y-4">
          <div className="border-l-4 border-cju-bright-blue pl-3 mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cju-deep-blue font-sans">대학 핵심 지원 복지 시설</h2>
            <p className="text-[11px] text-on-surface-variant font-medium">재학생들의 주거, 학습 및 창작 안정도를 뒷받침하는 우수 인프라</p>
          </div>

          <div className="space-y-3.5">
            {campusFacilities.map((fac, idx) => (
              <div key={idx} className="rounded-xl border border-slate-150 p-4 bg-white flex items-start gap-4">
                <div className="p-2.25 bg-amber-50 rounded-lg text-academic-gold shrink-0 border border-amber-100">
                  <Building className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-cju-deep-blue font-sans">{fac.name}</h4>
                  <span className="text-[9.5px] font-bold text-cju-bright-blue block mt-0.5 mb-1.5">{fac.capacity}</span>
                  <p className="text-xs text-on-surface-variant leading-relaxed font-sans">{fac.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Clubs list */}
        <div className="lg:col-span-1 space-y-4">
          <div className="border-l-4 border-academic-gold pl-3 mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cju-deep-blue font-sans">인기 학생 자치 동아리</h2>
            <p className="text-[11px] text-on-surface-variant font-medium">학내의 열기를 낭만으로 꽃피우는 대표 클럽</p>
          </div>

          <div className="space-y-3">
            {clubs.map((cl, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-150 rounded-xl p-4 shadow-sm hover:border-academic-gold/30 transition-all">
                <div className="flex justify-between items-center mb-1.5">
                  <h4 className="text-xs font-extrabold text-ink-black/90 font-sans">{cl.title}</h4>
                  <span className="text-[9px] font-bold text-academic-gold bg-amber-50 border border-amber-150 px-1.5 py-0.5 rounded">{cl.type}</span>
                </div>
                <p className="text-[10.5px] leading-relaxed text-slate-500 font-sans">{cl.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
