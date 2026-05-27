/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { Search, GraduationCap, ArrowRight, Tag, BookOpen, Layers, CheckCircle } from 'lucide-react';
import { DEPARTMENTS_DATA } from '../data';
import { Department } from '../types';

export default function AcademicsTab({ initialFilterCollege }: { initialFilterCollege?: string }) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCollege, setSelectedCollege] = useState<string>(initialFilterCollege || 'All');
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);

  // Colleges categories
  const colleges = ['All', '인문사회대학', '공과대학', '예술대학'];

  const filteredDepts = useMemo(() => {
    return DEPARTMENTS_DATA.filter(dept => {
      const matchCollege = selectedCollege === 'All' || dept.college === selectedCollege;
      const matchSearch = dept.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          dept.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          dept.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchCollege && matchSearch;
    });
  }, [selectedCollege, searchTerm]);

  // Dynamic Lucide icon renderer helper
  const renderIcon = (iconName: string, className: string) => {
    const IconComponent = (LucideIcons as any)[iconName] || GraduationCap;
    return <IconComponent className={className} />;
  };

  const selectedDept = DEPARTMENTS_DATA.find(d => d.id === selectedDeptId);

  return (
    <div className="flex flex-col w-full px-[20px] py-8 max-w-7xl mx-auto md:px-8">
      {/* Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-cju-deep-blue to-academic-gold p-6 md:p-10 text-white mb-8 shadow-md">
        <span className="text-[10px] font-bold text-academic-gold uppercase tracking-widest block mb-1">CJU Academic programs portal</span>
        <h1 className="text-2xl font-extrabold font-sans">단과대학 및 지망 주성 학과 안내</h1>
        <p className="text-xs text-white/85 leading-normal max-w-lg mt-1.5 font-medium animate-pulse">
          한국 최고 수준의 전담 교수진과 첨단 지식 ICT 기자재를 바탕으로 우수한 학술 역량을 설계해 나갑니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Filter and Lists */}
        <div className="lg:col-span-2 space-y-6">
          {/* Search and filter row */}
          <div className="flex flex-col sm:flex-row gap-3.5">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4.5 w-4.5" />
              <input
                type="text"
                placeholder="전공 학과명, 키워드, 태그 등으로 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 text-xs rounded-lg text-ink-black focus:border-cju-bright-blue focus:outline-none focus:ring-1 focus:ring-cju-bright-blue/20"
                id="dept-search-input"
              />
            </div>

            {/* Selection filters */}
            <div className="flex gap-1 overflow-x-auto no-scrollbar pb-1">
              {colleges.map((col) => (
                <button
                  key={col}
                  onClick={() => setSelectedCollege(col)}
                  className={`px-3 py-1 text-[11px] font-bold rounded-lg shrink-0 border transition-all ${
                    selectedCollege === col
                      ? 'bg-cju-deep-blue text-white border-cju-deep-blue shadow-sm'
                      : 'bg-white border-slate-200 text-on-surface-variant hover:bg-soft-gray'
                  }`}
                  id={`college-filter-btn-${col}`}
                >
                  {col === 'All' ? '전체 대학' : col}
                </button>
              ))}
            </div>
          </div>

          {/* Department Lists */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredDepts.map((dept) => (
              <div
                key={dept.id}
                onClick={() => setSelectedDeptId(dept.id === selectedDeptId ? null : dept.id)}
                className={`cursor-pointer rounded-xl border p-5 bg-white transition-all hover:shadow-md flex flex-col justify-between ${
                  selectedDeptId === dept.id
                    ? 'border-cju-bright-blue shadow-md ring-1 ring-cju-bright-blue/30 scale-[1.01]'
                    : 'border-slate-150'
                }`}
                id={`dept-card-${dept.id}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-slate-50 border rounded-lg text-cju-bright-blue shadow-inner">
                        {renderIcon(dept.icon, 'h-4.5 w-4.5')}
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-cju-bright-blue block leading-none">{dept.college}</span>
                        <h3 className="text-xs font-black text-ink-black font-sans leading-tight mt-1">{dept.name}</h3>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10.5px] leading-relaxed text-slate-450 line-clamp-3 mb-4 italic">
                    "{dept.description}"
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 mt-auto border-t border-slate-100/60 pt-3">
                  {dept.tags.map((tg, idx) => (
                    <span
                      key={idx}
                      className="rounded bg-slate-50 border border-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-400"
                    >
                      #{tg}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {filteredDepts.length === 0 && (
              <div className="col-span-full py-12 text-center text-slate-400 bg-white rounded-xl border border-dashed border-slate-200">
                <GraduationCap className="h-10 w-10 mx-auto mb-2 text-slate-300 stroke-[1.5]" />
                <p className="text-xs">요청하신 조건에 부합하는 전공 정보를 찾지 못했습니다.</p>
                <button
                  onClick={() => { setSearchTerm(''); setSelectedCollege('All'); }}
                  className="mt-3 text-xs font-bold text-cju-bright-blue hover:underline"
                  id="reset-dept-filter-btn"
                >
                  필터 초기화하기
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Detailed views */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedDept ? (
              <motion.div
                key={selectedDept.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="rounded-2xl border border-slate-150 bg-white p-6 shadow-md"
              >
                {/* Header */}
                <div className="flex items-center gap-3 border-b border-soft-gray pb-4 mb-4">
                  <div className="p-2.5 bg-sky-50 text-cju-bright-blue rounded-xl border border-sky-100">
                    {renderIcon(selectedDept.icon, 'h-6 w-6')}
                  </div>
                  <div>
                    <span className="text-[9.5px] font-bold text-cju-bright-blue leading-none block">{selectedDept.college}</span>
                    <h3 className="text-base font-black text-cju-deep-blue mt-1 font-sans leading-none">{selectedDept.name}</h3>
                  </div>
                </div>

                {/* Body details */}
                <div className="space-y-6">
                  <div>
                    <span className="text-[9.5px] font-bold text-slate-405 block uppercase tracking-widest mb-1">전공 핵심 소개</span>
                    <p className="text-xs leading-relaxed text-ink-black/90 font-sans">
                      {selectedDept.description}
                    </p>
                  </div>

                  {/* Highlights curriculum */}
                  <div>
                    <span className="text-[9.5px] font-bold text-cju-deep-blue block uppercase tracking-widest mb-2 flex items-center gap-1.5 font-sans">
                      <BookOpen className="h-4 w-4 text-academic-gold" />
                      핵심 설계 교과목 (Curriculum)
                    </span>
                    <div className="space-y-1.5">
                      {selectedDept.curriculum.map((curr, i) => (
                        <div key={i} className="flex gap-2 text-[10.5px] text-on-surface-variant bg-slate-50 border border-slate-100 px-3 py-2 rounded-lg">
                          <span className="text-academic-gold font-bold">✓</span>
                          <span>{curr}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Career prospects */}
                  <div>
                    <span className="text-[9.5px] font-bold text-cju-deep-blue block uppercase tracking-widest mb-2 flex items-center gap-1.5 font-sans">
                      <Layers className="h-4 w-4 text-cju-bright-blue" />
                      졸업 후 취업 및 유관 진로분야 (Career prospects)
                    </span>
                    <div className="grid grid-cols-1 gap-1.5">
                      {selectedDept.prospects.map((pros, i) => (
                        <div key={i} className="flex items-center gap-2 text-[10.5px] text-on-surface-variant font-sans">
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                          <span>{pros}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-8 text-center text-slate-400">
                <GraduationCap className="h-12 w-12 mx-auto mb-3 text-slate-300 stroke-[1.2]" />
                <h4 className="text-xs font-bold text-cju-deep-blue leading-none mb-1">상세 전공 가이드 보드</h4>
                <p className="text-[10.5px] text-on-surface-variant leading-normal">
                  왼쪽 학과 목록 중에서 궁금하신 전공을 탭하시면 구체적인 연계 교육과정(Curriculum)과 미래 유망 취업 수혜 진단을 확인하실 수 있습니다.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
