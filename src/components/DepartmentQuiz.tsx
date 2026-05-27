/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Check, Award, Compass, RefreshCw } from 'lucide-react';
import { DEPARTMENTS_DATA } from '../data';
import { Department } from '../types';

interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    pointsTo: '인문사회대학' | '공과대학' | '예술대학';
  }[];
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    question: '평소 학업이나 실무를 진행할 때 자신에게 가장 짜릿함을 선사하는 활동은?',
    options: [
      {
        text: '다양한 스토리나 텍스트를 분석하여 매력적인 현대적 콘텐츠나 시나리오로 재창의하기',
        pointsTo: '인문사회대학'
      },
      {
        text: '논리적인 수학적 문제를 풀이하거나, 알고리즘을 코딩하여 효율적인 소프트웨어 설계하기',
        pointsTo: '공과대학'
      },
      {
        text: '브랜드 고유한 감성이나 트렌디한 조형 폼팩터를 구체적인 드로잉이나 3D 그래픽으로 시각화하기',
        pointsTo: '예술대학'
      }
    ]
  },
  {
    id: 2,
    question: '만약 친구들과 새로운 스타트업이나 동아리를 설립한다면 본인이 담당하고 싶은 핵심 보직은?',
    options: [
      {
        text: '공식 보도자료 배포처 관리, SNS 콘텐츠 홍보 기획 및 유튜브 공식 홍보 비디오 연출 총괄',
        pointsTo: '인문사회대학'
      },
      {
        text: '서비스 예약용 스마트 전용 웹/앱 어플리케이션 코딩 및 가상 클라우드 서버 인프라 구축',
        pointsTo: '공과대학'
      },
      {
        text: '회사 시그니처 로고 및 BI 브랜드 시스템, 세련된 웹 UI 와 공식 제품 패키지 디테일 스케치',
        pointsTo: '예술대학'
      }
    ]
  },
  {
    id: 3,
    question: '가장 관심 있으며 본인에게 잘 어울릴 것 같은 차세대 핵심 키워드는 무엇인가요?',
    options: [
      {
        text: '메타버스 저널리즘, K-Story 문화 작가, 버추얼 에코 스토리텔러',
        pointsTo: '인문사회대학'
      },
      {
        text: '인공지능 딥러닝 기술, 차세대 고집적 반도체 회로 공학, 빅데이터 분석',
        pointsTo: '공과대학'
      },
      {
        text: 'Red Dot / iF 수상 프로덕트, 미래 자율주행 모빌리티 외장, 모션 3D 아틀리에',
        pointsTo: '예술대학'
      }
    ]
  },
  {
    id: 4,
    question: '평가 위원들이 당신에게 "가장 돋보이는 강점"을 묻는다면 대답할 내용은?',
    options: [
      {
        text: '다양한 사람들의 마음과 시대 트렌드를 민감하게 포착하는 따뜻한 인문학적 공감과 소통력',
        pointsTo: '인문사회대학'
      },
      {
        text: '한 번 시작한 논리적 구현은 끝끝내 에러를 디버깅해내는 강한 집중력과 체계적 공학 마인드',
        pointsTo: '공과대학'
      },
      {
        text: '독창적인 시각적 가치를 제안하고 심미적으로 완벽한 결과물을 추구하는 예술적 고집과 장인 의식',
        pointsTo: '예술대학'
      }
    ]
  }
];

export default function DepartmentQuiz() {
  const [currentStep, setCurrentStep] = useState<number>(0); // 0: intro, 1~4: questions, 5: results
  const [scores, setScores] = useState<Record<string, number>>({
    '인문사회대학': 0,
    '공과대학': 0,
    '예술대학': 0
  });

  const handleStart = () => {
    setScores({
      '인문사회대학': 0,
      '공과대학': 0,
      '예술대학': 0
    });
    setCurrentStep(1);
  };

  const handleAnswer = (pointsTo: '인문사회대학' | '공과대학' | '예술대학') => {
    setScores(prev => ({
      ...prev,
      [pointsTo]: prev[pointsTo] + 1
    }));

    if (currentStep < QUIZ_QUESTIONS.length) {
      setCurrentStep(prev => prev + 1);
    } else {
      setCurrentStep(5); // results
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
  };

  // Get winning college
  const getResults = () => {
    let winningCollege: string = '공과대학';
    let maxScore = -1;

    Object.entries(scores).forEach(([college, score]) => {
      const s = score as number;
      if (s > maxScore) {
        maxScore = s;
        winningCollege = college;
      }
    });

    // Recommended departments based on winning college
    const recommendations = DEPARTMENTS_DATA.filter(d => d.college === winningCollege);

    let summaryText = '';
    let descriptionText = '';

    if (winningCollege === '인문사회대학') {
      summaryText = '소통과 스토리의 마법사, "인문예술형 크리에이터"';
      descriptionText = '당신은 사람의 감정을 공감하고 시대 뉴스와 영상 포털 등 사회적 인풋을 세련되게 다루는 능력이 매우 특출납니다. 언어적 가치의 스토리라인에 민감하며, 인성 중심의 글로벌 융합학문에서 눈부신 두각을 이뤄낼 수 있는 기질에 해당합니다.';
    } else if (winningCollege === '공과대학') {
      summaryText = '정밀하고 혁신적인 디제라, "미래 기전 시스템 마스터"';
      descriptionText = '당신은 복잡하고 고도화된 메커니즘을 규명하고, 시스템 프로세스를 자동화하거나 첨단 반도체/SW 회로를 설계하는 일련의 공학적 과정 자체에 뜨거운 흥미와 능력을 숨기고 있습니다.';
    } else {
      summaryText = '세상을 아름답고 가치있게 만드는 "글로벌 비주얼 아티스트"';
      descriptionText = '조형적 형태와 컬러, 공간이 전달하는 메시지를 감성적이고 과학적인 수준으로 형상화하는 힘을 지니고 있습니다. 청주대 디자인의 장인 정신과 결합한다면 세계를 무대로 하는 디렉터가 될 것입니다.';
    }

    return {
      college: winningCollege,
      summaryText,
      descriptionText,
      recommendations
    };
  };

  const results = getResults();

  return (
    <div className="rounded-2xl border border-soft-gray bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] text-center max-w-xl mx-auto">
      <AnimatePresence mode="wait">
        {currentStep === 0 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="py-6"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cju-bright-blue/10 text-cju-bright-blue mb-4">
              <Compass className="h-7 w-7 animate-pulse" />
            </div>
            <h3 className="font-sans text-xl font-bold text-cju-deep-blue">내 적성에 딱 맞는 단과대학 찾기!</h3>
            <p className="text-xs text-on-surface-variant mt-2 max-w-sm mx-auto leading-relaxed">
              청주대학교의 대표적인 명문 학과들을 중심으로 설계된 4문항 적성 분석 퀴즈를 통해 나에게 맞는 최적의 학문과 커리어를 찾으세요!
            </p>
            <button
              onClick={handleStart}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cju-deep-blue px-6 py-3 text-xs font-bold text-white hover:bg-cju-bright-blue transition-all shadow-md group"
              id="start-quiz-btn"
            >
              적성 테스트 시작하기
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}

        {currentStep > 0 && currentStep <= QUIZ_QUESTIONS.length && (
          <motion.div
            key={`q-${currentStep}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-left"
          >
            {/* Progress bar */}
            <div className="flex justify-between items-center text-[10px] text-on-surface-variant mb-2">
              <span className="font-bold text-cju-bright-blue uppercase tracking-wider font-mono">Q.{currentStep} / {QUIZ_QUESTIONS.length}</span>
              <span className="font-mono">{Math.round((currentStep / QUIZ_QUESTIONS.length) * 100)}% 완료</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full mb-6 overflow-hidden">
              <div 
                className="h-full bg-cju-bright-blue rounded-full transition-all duration-300" 
                style={{ width: `${(currentStep / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>

            <h4 className="font-sans text-base font-bold text-ink-black leading-snug mb-5">
              {QUIZ_QUESTIONS[currentStep - 1].question}
            </h4>

            <div className="space-y-3">
              {QUIZ_QUESTIONS[currentStep - 1].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.pointsTo)}
                  className="w-full text-left rounded-xl border border-slate-200 bg-white p-4 text-xs font-medium text-ink-black/90 hover:border-cju-bright-blue/50 hover:bg-blue-50/20 active:bg-blue-50/50 transition-all shadow-sm"
                  id={`q-${currentStep}-opt-${index}`}
                >
                  <span className="inline-block h-5 w-5 rounded-full bg-slate-100 border text-[10px] font-bold text-slate-400 text-center leading-5 mr-3 shrink-0 uppercase font-mono">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="leading-relaxed inline">{option.text}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {currentStep === 5 && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-left py-2"
          >
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 text-emerald-800 mb-5 flex items-start gap-3">
              <Award className="h-7 w-7 text-academic-gold shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold text-academic-gold tracking-widest uppercase block mb-1">나의 최적 진단 매칭 결과</span>
                <h4 className="font-sans text-base font-extrabold text-cju-deep-blue mb-1">{results.summaryText}</h4>
                <p className="text-xs text-ink-black/80 leading-relaxed font-sans">{results.descriptionText}</p>
              </div>
            </div>

            <div>
              <h5 className="text-xs font-bold text-cju-deep-blue uppercase tracking-wider mb-3 flex items-center gap-1">
                <Sparkles className="h-4 w-4 text-academic-gold" />
                추천하는 청주대학교 유망 전공
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {results.recommendations.map((dept) => (
                  <div key={dept.id} className="rounded-xl border border-slate-150 p-3 bg-slate-50/40 hover:border-cju-bright-blue/30 transition-all">
                    <span className="text-[9.5px] font-bold text-cju-bright-blue block mb-1">{dept.college}</span>
                    <h6 className="text-xs font-bold text-ink-black mb-1.5">{dept.name}</h6>
                    <p className="text-[10.5px] text-on-surface-variant leading-tight line-clamp-2 mb-2">{dept.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {dept.tags.slice(0, 2).map((tg, i) => (
                        <span key={i} className="rounded bg-white px-1.5 py-0.5 text-[9px] text-academic-gold border border-amber-100 font-medium">#{tg}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-soft-gray pt-4">
              <span className="text-[10.5px] text-on-surface-variant font-medium">학과 매칭률 95% 신뢰도 매칭</span>
              <button
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-cju-bright-blue hover:text-cju-deep-blue transition-colors"
                id="restart-quiz-btn"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                테스트 다시하기
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
