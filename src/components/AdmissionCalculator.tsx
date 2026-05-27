/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Calculator, Award, ArrowRight, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { DEPARTMENTS_DATA, SCHOLARSHIPS_DATA } from '../data';
import { Department, ScholarshipInfo } from '../types';

export default function AdmissionCalculator() {
  const [grade, setGrade] = useState<number>(3.5);
  const [selectedDeptId, setSelectedDeptId] = useState<string>(DEPARTMENTS_DATA[1].id); // default computer eng
  const [satScore, setSatScore] = useState<number>(3); // 수능 평균 등급

  const selectedDept = DEPARTMENTS_DATA.find(d => d.id === selectedDeptId) || DEPARTMENTS_DATA[0];

  // Logic: suitability score
  // Cheongju University standard typical admission cutoffs:
  // Computer engineering: 2.5 ~ 4.0
  // Semiconductor engineering: 2.0 ~ 3.5
  // Visual design: 2.5 ~ 4.2 (+ practical exam or general)
  // Industrial design: 2.2 ~ 4.0
  // Korean literature / Media content: 3.0 ~ 4.8
  const getSuitability = () => {
    let baseCutoff = 3.5;
    if (selectedDept.id === 'dept-2') baseCutoff = 3.0; // computer
    if (selectedDept.id === 'dept-5') baseCutoff = 2.8; // semiconductor
    if (selectedDept.id === 'dept-3') baseCutoff = 3.2; // visual design
    if (selectedDept.id === 'dept-6') baseCutoff = 3.4; // industrial design
    if (selectedDept.id === 'dept-4') baseCutoff = 3.8; // media

    const difference = baseCutoff - grade;

    if (grade <= 1.5) {
      return {
        label: '안정 (극상위격 수석유력)',
        color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
        progressBarColor: 'bg-emerald-500',
        percent: 98,
        desc: '합격 가능성이 매우 높으며 수석 입학 장학 대상 유력 순위군에 포진하고 있습니다.'
      };
    } else if (difference >= 0.8) {
      return {
        label: '안정 (최우수 합격권)',
        color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
        progressBarColor: 'bg-emerald-500',
        percent: 92,
        desc: '학과 평균 입결 성적을 여유 있게 상회하므로 편안하게 서류 및 면접을 대비하실 추천군입니다.'
      };
    } else if (difference >= -0.2) {
      return {
        label: '적정 (합격 유력권)',
        color: 'text-cju-bright-blue bg-blue-50 border-blue-200',
        progressBarColor: 'bg-cju-bright-blue',
        percent: 78,
        desc: '해당 전공의 표준 입학 성적 스펙트럼 중심부에 위치하고 있어 적극적인 조기 원서 등록을 추천드립니다.'
      };
    } else if (difference >= -1.0) {
      return {
        label: '소신 (지원 적합군)',
        color: 'text-amber-600 bg-amber-50 border-amber-200',
        progressBarColor: 'bg-amber-500',
        percent: 54,
        desc: '경쟁률 및 예비 합격 번호 추이에 따라 유동적이나 적극적인 면접 보강과 면접 가산점을 통해 극복 가능한 권역입니다.'
      };
    } else {
      return {
        label: '도전 (상향 조정군)',
        color: 'text-rose-600 bg-rose-50 border-rose-200',
        progressBarColor: 'bg-rose-500',
        percent: 25,
        desc: '내신 반영 전형 외에 수능 최저학력 조건 충족 기준 적용 전형 혹은 맞춤형 실기/고교 학생부 종합 교과 전형 개별 진단을 의뢰하십시오.'
      };
    }
  };

  const suitability = getSuitability();

  // Dynamic estimate tuition
  const getTuitionEst = () => {
    if (selectedDept.college === '공과대학') return '4,250,000원';
    if (selectedDept.college === '예술대학') return '4,480,000원';
    return '3,720,000원'; // 인문사회
  };

  // Qualified scholarships
  const getQualifiedScholarships = (): ScholarshipInfo[] => {
    const list: ScholarshipInfo[] = [];
    if (grade <= 2.2 || satScore <= 2) {
      const match = SCHOLARSHIPS_DATA.find(s => s.id === 'scholar-1');
      if (match) list.push(match);
    }
    if (grade <= 4.0) {
      const match = SCHOLARSHIPS_DATA.find(s => s.id === 'scholar-2');
      if (match) list.push(match);
    }
    const oths = SCHOLARSHIPS_DATA.filter(s => s.id !== 'scholar-1' && s.id !== 'scholar-2');
    list.push(...oths);
    return list;
  };

  const qualScholars = getQualifiedScholarships();

  const handleReset = () => {
    setGrade(3.5);
    setSatScore(3);
    setSelectedDeptId(DEPARTMENTS_DATA[1].id);
  };

  return (
    <div className="rounded-2xl border border-soft-gray bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center gap-2 mb-6 border-b border-soft-gray pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cju-deep-blue text-white">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-sans text-lg font-bold text-cju-deep-blue">내신 성적 기반 모의 산출 시스템</h3>
          <p className="text-xs text-on-surface-variant">지원하고자 하는 내신 등급과 단과대학에 따른 맞춤 진단</p>
        </div>
        <button 
          onClick={handleReset} 
          className="ml-auto rounded-full p-2 text-on-surface-variant hover:bg-soft-gray transition-colors"
          title="초기화"
          id="reset-calc-btn"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Input Fields */}
        <div className="space-y-6">
          {/* Grade Input */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-cju-deep-blue uppercase tracking-wider flex items-center gap-1">
                고교 내신 평균 등급 (1등급 ~ 9등급)
              </label>
              <span className="text-lg font-black text-cju-bright-blue font-mono">{grade.toFixed(2)}등급</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="9.0"
              step="0.05"
              value={grade}
              onChange={(e) => setGrade(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-cju-bright-blue"
              id="calc-grade-slider"
            />
            <div className="flex justify-between text-[10px] text-on-surface-variant mt-1 font-mono">
              <span>1.0 (최우수)</span>
              <span>3.5 (평균)</span>
              <span>5.0</span>
              <span>7.0</span>
              <span>9.0 (하위)</span>
            </div>
          </div>

          {/* SAT average target Input */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-cju-deep-blue uppercase tracking-wider">
                수능 평균 등급 (추정 조건부 반영)
              </label>
              <span className="text-sm font-bold text-ink-black font-mono">{satScore}등급</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setSatScore(num)}
                  className={`py-1.5 text-xs font-semibold rounded-md border font-mono transition-all ${
                    satScore === num
                      ? 'bg-cju-bright-blue text-white border-cju-bright-blue shadow-sm'
                      : 'border-slate-200 text-on-surface-variant hover:bg-soft-gray'
                  }`}
                  id={`sat-btn-${num}`}
                >
                  {num}등급
                </button>
              ))}
            </div>
          </div>

          {/* Target Department Selection */}
          <div>
            <label className="text-xs font-bold text-cju-deep-blue uppercase tracking-wider block mb-2">
              지망 단과대학 및 수성 전공 선택
            </label>
            <select
              value={selectedDeptId}
              onChange={(e) => setSelectedDeptId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-ink-black focus:border-cju-bright-blue focus:outline-none"
              id="calc-dept-select"
            >
              {DEPARTMENTS_DATA.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  [{dept.college}] {dept.name}
                </option>
              ))}
            </select>
            <span className="text-[10.5px] text-on-surface-variant mt-1.5 block leading-relaxed italic bg-soft-gray/50 rounded p-2 border-l-2 border-academic-gold">
              "{selectedDept.description}"
            </span>
          </div>
        </div>

        {/* Right Suitability Diagnostic Outcomes */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-5 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-3">종합 진단 결과 리포트</h4>
            
            {/* Status indicator badge */}
            <div className={`rounded-lg border px-4 py-3 text-sm font-semibold mb-4 leading-normal ${suitability.color}`}>
              <div className="flex items-center justify-between mb-1">
                <span>예측 합격 안정도</span>
                <span className="text-base font-bold">{suitability.label}</span>
              </div>
              <p className="text-[11.5px] font-normal leading-relaxed opacity-90">{suitability.desc}</p>
            </div>

            {/* Suitability Meter */}
            <div className="mb-5">
              <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                <span>안정도 퍼센트 지수</span>
                <span className="font-mono">{suitability.percent}%</span>
              </div>
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 rounded-full ${suitability.progressBarColor}`} 
                  style={{ width: `${suitability.percent}%` }}
                />
              </div>
            </div>

            {/* Estimated expense block */}
            <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
              <div className="rounded-lg bg-white p-3 border border-slate-100 shadow-sm">
                <span className="text-slate-400 block mb-0.5">평균 등록금 (학기당)</span>
                <span className="font-black text-cju-deep-blue font-mono text-sm">{getTuitionEst()}</span>
              </div>
              <div className="rounded-lg bg-white p-3 border border-slate-100 shadow-sm">
                <span className="text-slate-400 block mb-0.5">수혜 자격 장학 목록수</span>
                <span className="font-black text-academic-gold font-mono text-sm">{qualScholars.length}개 최적 매칭</span>
              </div>
            </div>
          </div>

          {/* Qualified Scholarship Guides */}
          <div>
            <h5 className="text-[11px] font-extrabold text-cju-deep-blue uppercase tracking-wider mb-2.5 flex items-center gap-1">
              <Award className="h-3.5 w-3.5 text-academic-gold" />
              추천 및 우선 수혜 자격 장학제도
            </h5>
            <div className="space-y-2">
              {qualScholars.slice(0, 2).map((sch) => (
                <div key={sch.id} className="rounded bg-white p-2.5 border border-slate-100 shadow-sm text-[10.5px]">
                  <div className="flex items-center justify-between font-bold text-ink-black mb-0.5">
                    <span>{sch.name}</span>
                    <span className="text-academic-gold shrink-0 font-sans">{sch.amount}</span>
                  </div>
                  <p className="text-slate-400 text-[10px] leading-tight line-clamp-1">혜택 요건: {sch.criteria}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end border-t border-soft-gray pt-4 text-xs text-on-surface-variant rounded">
        <span className="flex items-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 text-academic-gold" />
          본 데이터는 과거 청주대학교 입학 안내 결과를 준용해 제작되었으나, 당해 모집 조건에 따라 변동될 수 있습니다.
        </span>
      </div>
    </div>
  );
}
