/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { X, Calendar, User, Tag } from 'lucide-react';
import { NewsItem } from '../types';

interface NewsModalProps {
  item: NewsItem;
  onClose: () => void;
}

export default function NewsModal({ item, onClose }: NewsModalProps) {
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

      {/* Modal Container */}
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
          id="close-news-modal-btn"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Featured Image */}
        <div className="relative h-60 w-full md:h-72">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <span className="inline-block rounded-full bg-academic-gold px-3 py-1 text-xs font-semibold tracking-wider text-white mb-2">
              {item.category}
            </span>
            <h2 className="text-xl font-bold font-sans md:text-2xl leading-tight text-white drop-shadow-sm">
              {item.title}
            </h2>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 md:p-8 max-h-[50vh] overflow-y-auto no-scrollbar">
          {/* Meta Info */}
          <div className="flex flex-wrap gap-4 text-xs text-on-surface-variant border-b border-soft-gray pb-4 mb-4">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-cju-bright-blue" />
              {item.date}
            </span>
            <span className="flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-cju-bright-blue" />
              {item.author}
            </span>
            <span className="flex items-center gap-1">
              <Tag className="h-3.5 w-3.5 text-academic-gold" />
              청주대학교 공식 안내
            </span>
          </div>

          {/* Actual text body */}
          <div className="text-sm leading-relaxed text-ink-black/90 font-sans space-y-4 whitespace-pre-line">
            {item.content}
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="border-t border-soft-gray bg-surface-container-low px-6 py-4 flex justify-between items-center">
          <span className="text-xs text-on-surface-variant font-mono">Cheongju University News portal</span>
          <button
            onClick={onClose}
            className="rounded-lg bg-cju-deep-blue px-4 py-1.5 text-xs font-semibold text-white hover:bg-opacity-90 transition-all shadow-md"
            id="close-news-bottom-btn"
          >
            닫기
          </button>
        </div>
      </motion.div>
    </div>
  );
}
