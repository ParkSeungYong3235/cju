/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { X, MapPin, Sparkles, Building2 } from 'lucide-react';
import { TourLocation } from '../types';

interface CampusTourModalProps {
  location: TourLocation;
  onClose: () => void;
}

export default function CampusTourModal({ location, onClose }: CampusTourModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 rounded-full bg-black/40 p-2 text-white hover:bg-black/60 transition-colors"
          id="close-tour-modal-btn"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Banner image */}
        <div className="relative h-56 w-full sm:h-64 md:h-72">
          <img
            src={location.imageUrl}
            alt={location.name}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 text-white flex flex-col gap-1">
            <span className="flex items-center gap-1.5 text-xs text-academic-gold font-semibold tracking-wider">
              <Building2 className="h-3.5 w-3.5" />
              청주대학교 공식 캠퍼스 투어 가이드
            </span>
            <h2 className="text-xl font-bold font-sans md:text-2xl leading-tight text-white drop-shadow-sm">
              {location.name}
            </h2>
          </div>
        </div>

        {/* Body content */}
        <div className="p-6 md:p-8 max-h-[50vh] overflow-y-auto no-scrollbar">
          {/* Location details */}
          {location.locationInCampus && (
            <div className="flex items-start gap-2 rounded-lg bg-soft-gray p-3.5 text-sm mb-5 text-on-surface-variant">
              <MapPin className="h-4 w-4 mt-0.5 text-cju-bright-blue shrink-0" />
              <div>
                <span className="font-semibold text-cju-deep-blue block mb-0.5">교내 상세 위치</span>
                <span className="text-xs">{location.locationInCampus}</span>
              </div>
            </div>
          )}

          {/* Core Description */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cju-deep-blue mb-2 flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-academic-gold" />
              건물 요약 및 역사
            </h3>
            <p className="text-sm leading-relaxed text-ink-black/95 font-sans whitespace-pre-line">
              {location.description}
            </p>
          </div>

          {/* Highlights & Features */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-cju-deep-blue mb-3 flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-academic-gold" />
              주요 핵심 특징
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {location.features.map((feat, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-lg border border-soft-gray bg-white p-3 text-xs text-on-surface-variant shadow-sm hover:border-cju-bright-blue/30 transition-colors"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cju-bright-blue/10 text-[10px] font-bold text-cju-bright-blue font-mono">
                    {index + 1}
                  </span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-soft-gray bg-surface-container-low px-6 py-4 flex justify-between items-center">
          <span className="text-xs text-on-surface-variant font-mono">Cheongju Campus Tour Guide</span>
          <button
            onClick={onClose}
            className="rounded-lg bg-cju-deep-blue px-4 py-1.5 text-xs font-semibold text-white hover:bg-opacity-90 transition-all shadow-md"
            id="close-tour-bottom-btn"
          >
            닫기
          </button>
        </div>
      </motion.div>
    </div>
  );
}
