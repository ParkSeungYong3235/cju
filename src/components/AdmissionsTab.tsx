/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calculator, 
  MapPin, 
  Sparkles, 
  HelpCircle, 
  Search, 
  ChevronRight, 
  BookOpen, 
  CheckCircle,
  Calendar,
  Layers,
  Award,
  BookMarked
} from 'lucide-react';
import AdmissionCalculator from './AdmissionCalculator';
import DepartmentQuiz from './DepartmentQuiz';
import { SCHOLARSHIPS_DATA, CALENDAR_EVENTS } from '../data';

export default function AdmissionsTab() {
  const [activeSubTab, setActiveSubTab] = useState<'schedule' | 'diagnose' | 'scholarships'>('schedule');

  const recruitTracts = [
    {
      title: '수시 모집 (교과/종합)',
      period: '2024년 9월 9일 ~ 9월 13일',
      features: ['학생부 교과 전형 100% 반영', '비교과 자율 참여 기록 가산', '수능최저 일부 완화 적용']
    },
    {
      title: '정시 모집 (가/나/다군)',
      period: '2024년 12월 26일 ~ 12월 31일',
      features: ['수능 표준 점수 백분위 반영', '실기고사 과목별 차등 비율', '가산점 반영 가이드 충족']
    },
    {
      title: '편입학 모집',
      period: '2025년 1월초 수시 발표 후 공시',
      features: ['대학 전 학년 평점 평균 100%', '어학 가산 성취자 우선 수혜', '실무 학업 매칭성 일대일 면접']
    }
  ];

  const faqs = [
    {
      q: '내신 최저 등급 커트라인은 어느 수준인가요?',
      a: '학과별로 편차가 있으나, 일반 전형의 경우 컴퓨터공학 및 인기 반도체전공은 2등급 후반에서 3등급 중반, 예술디자인대학은 실기 반영 유무에 따라 3.5 ~ 4.5등급 수준에 합격선이 형성되고 있습니다.'
    },
    {
      q: '수시 지원 때 수능 최저학력 조건이 모든 학과에 적용되나요?',
      a: '아닙니다. 보건의료과학대학의 간호학과, 임상병리학과 등 핵심 특허 학과 및 군사학과 등 일부 대상 학과를 제외한 대부분의 일반 전공은 수능 최저학력 요건을 일체 반영하지 않습니다.'
    },
    {
      q: '기숙사 입사 비율과 선발 방식은 어떤가요?',
      a: '신입생의 경우 원거리 거주자를 100% 우선 선발하며, 입학 성적 비율을 고려해 고르게 안배합니다. 남녀 각각 쾌적한 전용 우암 기숙사 동을 운용합니다.'
    }
  ];

  return (
    <div className="flex flex-col w-full px-[20px] py-8 max-w-7xl mx-auto md:px-8">
      {/* Tab Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-cju-deep-blue to-cju-bright-blue p-6 md:p-10 text-white mb-8 shadow-md">
        <span className="text-[10px] font-bold text-academic-gold uppercase tracking-widest block mb-1">CJU Prospective Student center</span>
        <h1 className="text-2xl font-extrabold font-sans">청주대학교 입학지원 포털</h1>
        <p className="text-xs text-white/80 leading-normal max-w-lg mt-1.5 font-medium">
          자신의 재능과 잠재력을 가장 높고 소중하게 대성시킬 학문 전당, 청주대학교에서 미래 도전의 기틀을 완성하십시오.
        </p>
      </div>

      {/* Internal Navigation Sub-tabs */}
      <div className="flex border-b border-soft-gray mb-8">
        <button
          onClick={() => setActiveSubTab('schedule')}
          className={`flex-1 py-3 text-xs font-bold border-b-2 text-center transition-colors ${
            activeSubTab === 'schedule'
              ? 'border-cju-bright-blue text-cju-bright-blue'
              : 'border-transparent text-on-surface-variant hover:text-cju-deep-blue'
          }`}
          id="subtab-schedule-btn"
        >
          모집 전형 및 일정
        </button>
        <button
          onClick={() => setActiveSubTab('diagnose')}
          className={`flex-1 py-3 text-xs font-bold border-b-2 text-center transition-colors ${
            activeSubTab === 'diagnose'
              ? 'border-cju-bright-blue text-cju-bright-blue'
              : 'border-transparent text-on-surface-variant hover:text-cju-deep-blue'
          }`}
          id="subtab-diagnose-btn"
        >
          모의 성적 및 적성 진단
        </button>
        <button
          onClick={() => setActiveSubTab('scholarships')}
          className={`flex-1 py-3 text-xs font-bold border-b-2 text-center transition-colors ${
            activeSubTab === 'scholarships'
              ? 'border-cju-bright-blue text-cju-bright-blue'
              : 'border-transparent text-on-surface-variant hover:text-cju-deep-blue'
          }`}
          id="subtab-scholarships-btn"
        >
          입학 장학 혜택
        </button>
      </div>

      {/* Conditionally rendered sub-tab views */}
      {activeSubTab === 'schedule' && (
        <div className="space-y-10">
          {/* Main schedules timelines */}
          <div>
            <h2 className="text-sm font-extrabold text-cju-deep-blue mb-4 flex items-center gap-1">
              <Calendar className="h-4.5 w-4.5 text-academic-gold" />
              2025학년도 신입학 전형 핵심 세부 일정
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recruitTracts.map((tract, idx) => (
                <div key={idx} className="bg-white rounded-xl border border-slate-150 p-5 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-sm font-bold text-cju-deep-blue border-b border-soft-gray pb-2 mb-3 font-sans">{tract.title}</h3>
                  <div className="mb-4">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">예정 원서 접수 기한</span>
                    <span className="text-xs font-black text-cju-bright-blue font-mono">{tract.period}</span>
                  </div>
                  <ul className="space-y-2">
                    {tract.features.map((feat, i) => (
                      <li key={i} className="flex gap-1.5 text-[11px] text-on-surface-variant leading-snug">
                        <CheckCircle className="h-3.5 w-3.5 mt-0.5 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Calendar Widget */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-5">
              <h3 className="text-xs font-extrabold text-cju-deep-blue mb-4 flex items-center gap-1">
                <Layers className="h-4 w-4 text-academic-gold" />
                캠퍼스 주요 일정 달력
              </h3>
              <div className="divide-y divide-slate-150">
                {CALENDAR_EVENTS.map(ev => (
                  <div key={ev.id} className="py-2.5 flex items-center gap-3.5 text-xs text-on-surface-variant">
                    <div className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-white border font-bold text-center font-mono text-[11px] shadow-sm">
                      <span className="text-cju-bright-blue text-[9px] uppercase leading-none">{ev.month}월</span>
                      <span className="text-ink-black text-sm leading-none mt-0.5">{ev.day}</span>
                    </div>
                    <div>
                      <span className={`inline-block text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded border mb-0.5 ${
                        ev.type === 'admission' 
                          ? 'border-amber-200 text-amber-600 bg-amber-50' 
                          : ev.type === 'academic' 
                            ? 'border-sky-200 text-sky-650 bg-sky-50' 
                            : 'border-purple-200 text-purple-600 bg-purple-50'
                      }`}>
                        {ev.type}
                      </span>
                      <h4 className="font-bold text-ink-black/90 font-sans">{ev.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs Widget */}
            <div>
              <h3 className="text-xs font-semibold text-cju-deep-blue mb-4 flex items-center gap-1 uppercase tracking-wider">
                <HelpCircle className="h-4 w-4 text-academic-gold" />
                입학 관련 우수 자조 질문 (FAQ)
              </h3>
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="rounded-lg bg-white border border-slate-150 p-4 shadow-sm">
                    <h4 className="text-xs font-extrabold text-cju-deep-blue flex items-center gap-2 mb-1.5 font-sans">
                      <span className="font-serif italic text-cju-bright-blue text-sm">Q.</span>
                      {faq.q}
                    </h4>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed pl-4 font-sans border-l border-slate-250">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'diagnose' && (
        <div className="space-y-12">
          {/* Subsection 1: Admission Calculator */}
          <div>
            <div className="border-l-4 border-cju-bright-blue pl-3 mb-4">
              <h2 className="text-base font-extrabold text-cju-deep-blue font-sans">고교 내신 평균 성적 등록 모의 진단</h2>
              <p className="text-xs text-on-surface-variant mt-0.5">희망 등급을 간편하게 스크롤하여 진리 수용 전공의 적합도를 테스트하십시오.</p>
            </div>
            <AdmissionCalculator />
          </div>

          {/* Subsection 2: Department Quiz */}
          <div className="border-t border-slate-200/80 pt-10">
            <div className="border-l-4 border-academic-gold pl-3 mb-4 text-left">
              <h2 className="text-base font-extrabold text-cju-deep-blue font-sans">나의 핵심 흥미 적성 학과 스피드 매칭</h2>
              <p className="text-xs text-on-surface-variant mt-0.5">단 4문항의 스마트한 퀴즈를 바탕으로 청주대에 개설된 명문 학과를 매칭받을 수 있습니다.</p>
            </div>
            <DepartmentQuiz />
          </div>
        </div>
      )}

      {activeSubTab === 'scholarships' && (
        <div className="space-y-8" id="scholarships-section">
          <div className="border-l-4 border-academic-gold pl-3 mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cju-deep-blue font-sans">장학수혜율 79.2%의 명성에 걸맞은 청주대 장학제도</h2>
            <p className="text-xs text-on-surface-variant mt-0.5">배움터의 열정을 국가 지원과 연계하여 쾌적하게 학업을 이어가도록 돕습니다.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SCHOLARSHIPS_DATA.map((sch) => (
              <div key={sch.id} className="rounded-xl border border-slate-150 bg-white p-5 shadow-sm flex gap-4 hover:border-cju-bright-blue/30 transition-all">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-academic-gold">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-black text-cju-deep-blue mb-1 font-sans">{sch.name}</h3>
                  <div className="mb-2">
                    <span className="inline-block text-[9px] uppercase font-bold text-slate-400 mr-2">장학 규모:</span>
                    <span className="text-xs font-extrabold text-cju-bright-blue font-sans">{sch.amount}</span>
                  </div>
                  <div className="text-[10.5px] text-on-surface-variant leading-relaxed">
                    <p className="mb-1"><strong className="text-ink-black font-semibold">선발 대상:</strong> {sch.beneficiary}</p>
                    <p><strong className="text-ink-black font-semibold">반영 요건:</strong> {sch.criteria}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200/60 p-5 mt-6 flex flex-col md:flex-row items-center gap-4">
            <BookMarked className="h-10 w-10 text-cju-deep-blue shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-cju-deep-blue font-sans">교외 국가장학 연계 대폭 확대</h4>
              <p className="text-[10.5px] text-slate-500 leading-normal max-w-2xl mt-0.5">
                기초생활수급자 및 가계곤란 저소득층 학생의 경우, 정부 국가장학금 Ⅰ유형 및 교내 매칭 나눔 기여 전액 장학금을 연대 지급하여 실 수납 등록금 전액을 면제 처리해 학부모님의 학비 충격을 전액 완화해 드리고 있습니다.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
