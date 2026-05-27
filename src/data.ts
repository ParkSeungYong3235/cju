/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NewsItem, Department, TourLocation, ScholarshipInfo, CalendarEvent } from './types';

export const CAMPUS_HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpJvPZbjkRomZS-Axoc9Yj1DnizZJ10fFgEvFV0_FZPqx_rThRcUOj5aq5ferhj6M54fx_ZypXahiPhg_eSkof_G18mthUHrM9nk1bp7g55MzVN1zZJXFSHGiS7-8ZlaaKKBB7R4TedEAleDff4xBbP46pctIyMaPbePZLc2oevmcw-EjHAroKVQY7PCZ-yH-SgS0nSnzbX8Jl1T5q6zPHCGVzsr-6afSwrPW3JYH02-8Rnqnc77G0oTXQvIFP7HCWoH-MgOarXBo';

export const NEWS_DATA: NewsItem[] = [
  {
    id: 'news-1',
    category: '공지사항',
    title: '2024학년도 전기 학위수여식(졸업식) 안내',
    date: '2024.02.15',
    author: '교무처 학사지원팀',
    content: `2024학년도 전기 학위수여식을 아래와 같이 안내하오니 메달 및 졸업 증서 수령, 학위 가운 대여 등 일정을 확인하시어 소중한 졸업의 순간을 함께 기념해 주시기 바랍니다.

■ 개최 일시: 2024년 2월 21일(수) 오전 11:00
■ 개최 장소: 청주대학교 석우문화체육관
■ 대상자: 2023학년도 후기 및 2024학년도 전기 졸업생
■ 주요 안내 사항:
- 학위복(가운) 대여는 각 단과대학 교학팀에서 진행됩니다 (신분증 지참 필수).
- 차량 이용 시 당일 학내 주차료는 면제되나, 교통 혼잡이 예상되므로 가급적 대중교통 이용을 권장합니다.
- 포토존이 본관, 도서관 앞 잔디광장에 설칟되오니 기념 사진 촬영에 참고하시기 바랍니다.`,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHpjlHUVzcA_GAk6KCTmB1j69zWZOQYozQAcShgoQ4hB5Nu9v73eASY1OiLqBfehaHwZTCu8aRCQlgk1m3VZ0omTgDOyBJz31C8FBunaGC8_INDsrp0jY_1w5y1oiXBhWjJ1-epm2-rB1v4rntBnnShXMF7JICaQHdCTVBBsjHnyDU6TybeuNykwNcwtN1S2Ig4Wg57Xj8FR9YUzHvHK0N_RSHQBnemEnTv_PzDeGUCRKQv9xVgjwVKEQAm2uXz26hVgv6dHCKYrY'
  },
  {
    id: 'news-2',
    category: '보도자료',
    title: '청주대, 산학협력 선도대학(LINC 3.0) 육성사업 연차평가 우수대학 선정',
    date: '2024.02.10',
    author: '대외협력처 홍보팀',
    content: `청주대학교(총장 김윤배)가 교육부와 한국연구재단이 주관하는 3단계 산학연협력 선도대학 육성사업(LINC 3.0) 2차년도 연차평가 결과 '우수대학'으로 선정되어 미래 인재 양성에 더욱 탄력을 받게 되었습니다.

이번 평가에서 청주대는 항공, 방사광가속기, 바이오의약, 이차전지 등 지역 주력 강소산업과 연계한 산학 공동 기술 기술개발 성과 및 취창업 맞춤형 교육과정 도입에서 높은 평점을 받았습니다.

김윤배 총장은 "지역사회 및 산업체와 지속적인 상생 생태계를 확대하여 충북권 최상위를 넘어 전국 강소 대학으로서의 산학협력 기틀을 공고히 하겠다"고 소감을 밝혔습니다.`,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5miXsV0JwH78MJ8VzMtZ3GCM3Jq-Koc4uzN9_HEu6EkJcNIuPsmrUwXmrGLGJm4obCP8ZwspifsC_AbL0qSTEd3qfiYrOHHRe0E6hRwCRYSJci3HgME7saQVANp1FFzbncxVFMGbmJyNZ81L6usS_DU0dfPMwW_pGEEjyiOJbggxZ4bHzjlm4trCGySugdBRbQVxNuoV6kasj7khXGbgWROTF8peO0o7HioYZx7Q3yFwxxDp5BrsegX94TRs_arl16b72dBFqzSM'
  },
  {
    id: 'news-3',
    category: '장학정보',
    title: '2024학년도 1학기 교내·외 장학금 신청 및 지급 기준 변경 안내',
    date: '2024.02.01',
    author: '학생처 장학지원팀',
    content: `2024학년도 제1학기 청주대학교 등록생 및 입학생을 대상으로 장학 혜택 변경 및 교내 신설 장학 제도를 안내해 드립니다. 

올해 새롭게 선보이는 '우암 인재 육성 장학'부터 긴급 가계 곤란자를 위한 '디딤돌 복지 장학'까지 장학금의 수혜 범위가 대폭 확대되었습니다. 

■ 변경 핵심 사항:
- 국가장학금 연계 소득분위 0~3구간 학생 대상 교내 실납부 등록금 전액 지원 확대
- 외국어 성적 우수자 대상 '글로벌 챌린저 장학금' 기준 완화 (토익 750점 이상 대상)
- 학내 봉사 장학금 시간당 단가 인상 및 기숙사 거주생 대상 생활형 보조장학 신설`,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHpjlHUVzcA_GAk6KCTmB1j69zWZOQYozQAcShgoQ4hB5Nu9v73eASY1OiLqBfehaHwZTCu8aRCQlgk1m3VZ0omTgDOyBJz31C8FBunaGC8_INDsrp0jY_1w5y1oiXBhWjJ1-epm2-rB1v4rntBnnShXMF7JICaQHdCTVBBsjHnyDU6TybeuNykwNcwtN1S2Ig4Wg57Xj8FR9YUzHvHK0N_RSHQBnemEnTv_PzDeGUCRKQv9xVgjwVKEQAm2uXz26hVgv6dHCKYrY'
  },
  {
    id: 'news-4',
    category: '학사안내',
    title: '2024학년도 1학기 수강신청 일정 및 유의사항 안내',
    date: '2024.01.20',
    author: '교무처 수업학적팀',
    content: `2024학년도 1학기 수강신청 대상 학년별 세부 일정 및 필수 유의사항을 공지합니다. 원활한 수강신청을 위하여 사전에 교과목 번호와 수업 시간대를 점검하시길 바랍니다.

■ 학년별 수강신청 일정:
- 4학년: 2월 12일(월) 09:00 ~ 17:00
- 3학년: 2월 13일(화) 09:00 ~ 17:00
- 2학년: 2월 14일(수) 09:00 ~ 17:00
- 1학년 및 신·편입생: 2월 15일(목) 10:00 ~ 17:00
- 전체 학년 정정 및 취소: 2월 26일(월) ~ 3월 4일(월)

■ 유의사항:
- 수강신청 전 '소망가방(장바구니)' 담기 기능을 2월 5일부터 8일까지 지원하오니 사전에 활용하시길 바랍니다.
- 졸업 이수학점 및 필수 교양 이수 요건을 학번별로 반드시 사전에 자가 점검 하시기 바랍니다.`,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5miXsV0JwH78MJ8VzMtZ3GCM3Jq-Koc4uzN9_HEu6EkJcNIuPsmrUwXmrGLGJm4obCP8ZwspifsC_AbL0qSTEd3qfiYrOHHRe0E6hRwCRYSJci3HgME7saQVANp1FFzbncxVFMGbmJyNZ81L6usS_DU0dfPMwW_pGEEjyiOJbggxZ4bHzjlm4trCGySugdBRbQVxNuoV6kasj7khXGbgWROTF8peO0o7HioYZx7Q3yFwxxDp5BrsegX94TRs_arl16b72dBFqzSM'
  }
];

export const DEPARTMENTS_DATA: Department[] = [
  {
    id: 'dept-1',
    name: '국어국문학전공',
    college: '인문사회대학',
    description: '한국의 언어와 문학을 체계적으로 연찬하고, 글로벌 시대에 맞춘 혁신적 스토리텔링 개발 및 디지털 미디어 융합 콘텐츠를 폭넓게 창조하는 전문 문화 인재를 양성합니다.',
    prospects: ['방송작가 및 구성작가', '출판 및 웹소설 에디터', '카피라이터 및 마케터', '게임 시나리오 라이터', '학예사 및 대학교수'],
    curriculum: ['한국 문학 명작의 이해', '디지털 시대 융합 스토리텔링 실습', '크리에이티브 카피라이팅 기법', '한국어 교육 및 글로벌 한국학'],
    icon: 'MessageSquare',
    tags: ['스토리텔링', '출판/방송', '디지털 콘텐츠', 'K-Culture']
  },
  {
    id: 'dept-2',
    name: '컴퓨터공학과',
    college: '공과대학',
    description: '4차 산업혁명의 중추적 핵심인 인공지능, 빅데이터, 클라우드 컴퓨팅, IoT 인프라에 대한 실무 중심 역량을 완성하고 세계 최고 수준의 풀스택 SW 엔지니어를 집중 육성합니다.',
    prospects: ['웹/앱 소프트웨어 개발자', 'AI 및 데이터 엔지니어', '정보보안 컨설턴트', '클라우드 아키텍트 및 인프라 매니저', 'IT 국책 선임 연구원'],
    curriculum: ['자료구조와 알고리즘 최적화', '풀스택 기반 웹 애플리케이션 개발', '딥러닝 아키텍처 및 신경망 실습', '클라우드 가상화 및 컨테이너 기술'],
    icon: 'Cpu',
    tags: ['소프트웨어', 'AI/웹개발', '인공지능', '인기학과']
  },
  {
    id: 'dept-3',
    name: '시각디자인학과',
    college: '예술대학',
    description: '예술적 정교함과 실무 디자인 능력을 조합하여 브랜드 아이덴티티, 패키지 그래픽, 뉴미디어 인터랙티브 UI/UX 디자인을 선도하고 글로벌 크리에이티브 디렉터를 육성합니다.',
    prospects: ['국내외 유명 광고 대행사 디렉터', 'IT 대기업 UI/UX 디자이너', '브랜드 디자인 컨설턴트', '모션 그래픽 3D 아티스트', '수석 패키지 디자인 전문가'],
    curriculum: ['브랜딩 시스템 및 타이포그래피 마스터', '디지털 미디어 UI/UX 최신 인터랙션 디자인', '입체 패키징 지질 공학 및 디자인', '인포그래픽 및 3D 그래픽 렌더링'],
    icon: 'Paintbrush',
    tags: ['브랜딩', 'UI/UX 디자이너', '모션그래픽', '창의융합']
  },
  {
    id: 'dept-4',
    name: '미디어콘텐츠학과',
    college: '인문사회대학',
    description: '유튜브 크리에이션, 메타버스 콘텐츠, 비디오 저널리즘 기획 및 디지털 영상 연출 기법에 관한 통합 교육을 통해 다이내믹한 1인 뉴스룸 미디어 시대를 선도합니다.',
    prospects: ['방송영상 PD 및 편집 감독', '1인 미디어 콘텐츠 기획가', '글로벌 엔터테인먼트 마케터', '소셜 미디어 전략가', '버추얼 인플루언서 아티스트'],
    curriculum: ['디지털 카메라 앵글 및 조명 실무', '시네마 극작 및 유튜브 영상 편집 기법', '미디어 빅데이터 분석 및 수용자 마케팅', '버추얼 스튜디오 크리에이팅'],
    icon: 'Video',
    tags: ['유튜브', '영상 편집', '크리에이터', '미디어PD']
  },
  {
    id: 'dept-5',
    name: '반도체공학과',
    college: '공과대학',
    description: '청주 및 오창 클러스터 내 첨단 반도체 대기업(SK하이닉스, DB하이텍)과의 유기적 산학 연계를 통하여 실리콘 웨이퍼 회로 미세공정 설계, 생산 수율 제어 엔지니어를 집중 육성하고 채용 연계를 적극 지원합니다.',
    prospects: ['반도체 회로 설계 엔지니어', '소자 측정 분석 전문가', '반도체 미세공정 기술 장비 엔지니어', '디스플레이 개발 전문 기업', '대기업 장학생 특채 취업'],
    curriculum: ['초고집적 반도체 소자 물리', 'HDL 기반 디지털 회로 정밀 설계', '실리콘 미세 공정 화학 및 광학 연구', '반도체 장비 자동 제어 제라'],
    icon: 'CircuitBoard',
    tags: ['반도체', '실무중심', '정부지원', '초고속취업']
  },
  {
    id: 'dept-6',
    name: '산업디자인학과',
    college: '예술대학',
    description: '인체공학적 고찰, 미래 친환경 운송 인프라 및 가구/에너지 혁신 모빌리티 전반에 이르는 제품 디자인 통합 커리큘럼을 통해 Red Dot, iF 등 세계 유수 어워드 최다 수상을 자랑합니다.',
    prospects: ['국내외 자동차 회사 외관 디자이너', '가전제품 선행 리서치 디자이너', '인테리어 오브제 프로덕트 매니저', '아이디어 크라우드 펀딩 스타트업', '가구 및 생활용품 수석 디자이너'],
    curriculum: ['제품 폼 팩터의 이해와 모델링', 'UX 지향적 제품 인터랙션 설계', '3D CAD 및 고속 시제품 제작 워크숍', '운송 기기 미래 컨셉 익스테리어 기획'],
    icon: 'Layers',
    tags: ['제품 디자인', '자동차 디자인', '글로벌어워드', '실무연계']
  }
];

export const TOUR_LOCATIONS_DATA: TourLocation[] = [
  {
    id: 'loc-1',
    name: '청주대학교 청와대식 본관',
    description: '중후하고 대칭적인 미학을 자랑하는 대성로의 랜드마크 건물입니다. 청와대와 같은 우아한 양식의 지붕선과 석조 기둥이 조화를 이루어 청주대의 권위와 진리를 상징하며, 사계절 잔디밭과 함께 수많은 드라마와 촬영지의 메카로 각광받고 있습니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpJvPZbjkRomZS-Axoc9Yj1DnizZJ10fFgEvFV0_FZPqx_rThRcUOj5aq5ferhj6M54fx_ZypXahiPhg_eSkof_G18mthUHrM9nk1bp7g55MzVN1zZJXFSHGiS7-8ZlaaKKBB7R4TedEAleDff4xBbP46pctIyMaPbePZLc2oevmcw-EjHAroKVQY7PCZ-yH-SgS0nSnzbX8Jl1T5q6zPHCGVzsr-6afSwrPW3JYH02-8Rnqnc77G0oTXQvIFP7HCWoH-MgOarXBo',
    features: ['대표 시그니처 포토 스팟', '사계절 푸른 우암 잔디 광장', '웅장한 석조 클래식 파사드'],
    locationInCampus: '캠퍼스 서측 정문 직진 언덕 정상'
  },
  {
    id: 'loc-2',
    name: '중앙도서관',
    description: '최첨단 스마트 ICT 인프라와 쾌적한 학문 탐구의 열정이 조화된 공간입니다. 서가와 휴식 서정 공간, 팀 프로젝트 룸, 미디어 제작 스튜디오, VR 크리에이티브 시네마룸을 구비하여 청주대 학생들의 정보 길잡이 역할을 수행합니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKB35YeUywVKIYHTmQEBGcuRsc7H7cfF9okpd8JUlseB12AjUUylAFNsX7JZ4eEm3MZUhf0Wl40y1lBZ9KnaAKV80arGgMFZGjVYej-V06C9i8Ez5TfdiK2qocTTSQB2vhVx6CxBTk1spczIkJJZ8Y9q4--R6Zx-SYRWHN2GNydzG1pViEulS_o5-Nr1iOlvPI6mQlwO8o10sHfK9moryaBsdmxE77KaYSbpsnD3CwHyEaZtUGJXpHOKAir_Yayh0HY1CU1lyW7-o',
    features: ['모바일 좌석 예약 시스템', '연중무휴 오픈 스터디 카바나', 'VR 체험 부스 및 멀티룸'],
    locationInCampus: '본관 서측 70m 지점'
  },
  {
    id: 'loc-3',
    name: '석우문화체육관',
    description: '축제, 입학식, 각종 체육 대회 및 지역 국제 행사가 개최되는 중부권 최대 규모의 실내 다목적 체육관입니다. 뛰어난 시설과 최신 무대 기설을 겸비하여 청주 시민과 학생들이 하나 되는 감동의 대축제를 실현합니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWaQ6xOR2AKe1p1FD7r49bvJLqHuEDwdmtkuadsCzeUkjMIQ1bqE6LQdrdsap_AiyOI4ZlUo1Kz3t6zxqF0qloXVP34VpjgRes8jOLb8JXklF1c1xmdEe4ZuKZ75heLM0vJRy0O8X8Vfr5GQzfgCyqxcQ82nAzkKUwjJnB3Ot3XcJ3HDhVU_Xqb8mzttjfMLh5Ni3ebYas_0UivrtoNku5SIZt2h8kh7cp0OG2tqmHOPTD0a1M6xaGa0xaNcTWdruC8jX7QTIBOEE',
    features: ['5,000석 규모 최첨단 하이테크 관람석', '프로 배구 및 농구 공식 규격 코트', '대형 음향 반사판 어쿠스틱 제어 설비'],
    locationInCampus: '캠퍼스 동측 정문 우측'
  },
  {
    id: 'loc-4',
    name: '예술대학 디자인 종합 실습홀',
    description: '청주대의 또 하나의 찬란한 명가이자 세계 수많은 어워드를 점령한 예술 주역들의 요람입니다. 웅장한 개인 창작 아틀리에, 실물 모형 가공 정밀 고속 밀링실, 3D 프린팅 스페이스가 구비되어 연중 예술의 영혼과 장인 정신이 꺼지지 않습니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQOOLBjwru5V_8C9CjwOuTTvf5YLLqWPND1i_mpq8vwE2jl2OrHV15JqxkiTqJdjGCO2Unyn1E3pdB9rRIc-aK0QzoQVwEsFVhUFEDqB7JfbK61R7k9iz0y4L1RVc1Pw6wIM6HCEZOydZ5CooUaz8tk2326cZCBef1KoDSKlUf2sPX0RmH7P6k8pzzKZV6SHDbs_JNdog4omLLB2siKYDDjC4bYmL4hnnl4QJ4jrtBkMglZqrkvQjzmvB4WQbDCZItnsCTJTl4Dag',
    features: ['개인별 고출력 워크스테이션 배정', '작품 제작 및 대규모 실외 갤러리 파크', '국제 교류 도예가 연합 가마 스터디'],
    locationInCampus: '본관 뒤편 우람솔 동산 언덕길 초입'
  }
];

export const SCHOLARSHIPS_DATA: ScholarshipInfo[] = [
  {
    id: 'scholar-1',
    name: '우암 신입학 미래 인재 우수 장학',
    beneficiary: '전체 모집 전형 수석 및 상위 5% 입학생',
    amount: '4년간 등록금 전액 지원 + 도서비 학기당 100만 원',
    criteria: '수능 성적 지정 최우수 등급 획득 및 수석 입학 요건 동시 부합자'
  },
  {
    id: 'scholar-2',
    name: '디딤돌 민족 복지 나눔 장학',
    beneficiary: '가계 곤란자 및 다문화 가정 자녀',
    amount: '연간 실납부 등록금의 50% ~ 100% 면제',
    criteria: '한국장학재단 소득 연계 1분위 ~ 4분위 해당 재학생 중 직전 학기 평점 2.5 이상'
  },
  {
    id: 'scholar-3',
    name: '글로벌 챌린저 외국어 마스터 장학',
    beneficiary: '토익(TOEIC) 또는 토플 등 공인어학 우수자',
    amount: '학기당 150만 원 정액 지급 (생활비 지원 방식)',
    criteria: '토익 850점 (토플 100점) 이상 성적 유효 기간 내 제출자 중 재학 학기 무관'
  },
  {
    id: 'scholar-4',
    name: '산학협력 드림 스타트업 연구 인센티브',
    beneficiary: 'LINC 3.0 참여 산학 프로젝트 책임 수행 학생',
    amount: '연구 단기 장학 및 특허 기여 수수료 학기당 최대 200만 원',
    criteria: '산학 장려 과제 참여 및 교수 추천 평가 최상위 평가 등급자'
  }
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  { id: 'ev-1', month: '02', day: '12', title: '2024학년도 1학기 수강신청 시작', type: 'academic' },
  { id: 'ev-2', month: '02', day: '21', title: '2023학년도 전기 학위수여식', type: 'academic' },
  { id: 'ev-3', month: '03', day: '02', title: '2024학년도 1학기 개강 및 신입생 입학식', type: 'event' },
  { id: 'ev-4', month: '05', day: '15', title: '청주대학교 개교 기념 대동제 축제', type: 'event' },
  { id: 'ev-5', month: '09', day: '09', title: '2025학년도 신입학 수시 모집 원서 접수', type: 'admission' },
  { id: 'ev-6', month: '12', day: '26', title: '2025학년도 정시 모집 원서 접수 시작', type: 'admission' }
];
