/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppTab = 'home' | 'admissions' | 'academics' | 'life';

export interface NewsItem {
  id: string;
  category: '공지사항' | '보도자료' | '학사안내' | '장학정보';
  title: string;
  date: string;
  content: string;
  imageUrl: string;
  author: string;
}

export interface Department {
  id: string;
  name: string;
  college: string;
  description: string;
  prospects: string[];
  curriculum: string[];
  icon: string;
  tags: string[];
}

export interface TourLocation {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  features: string[];
  locationInCampus?: string;
}

export interface ScholarshipInfo {
  id: string;
  name: string;
  beneficiary: string;
  amount: string;
  criteria: string;
}

export interface CalendarEvent {
  id: string;
  month: string;
  day: string;
  title: string;
  type: 'academic' | 'admission' | 'event';
}
