/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import TopAppBar from './components/TopAppBar';
import BottomNavBar from './components/BottomNavBar';
import HomeTab from './components/HomeTab';
import AdmissionsTab from './components/AdmissionsTab';
import AcademicsTab from './components/AcademicsTab';
import LifeTab from './components/LifeTab';
import NewsModal from './components/NewsModal';
import CampusTourModal from './components/CampusTourModal';
import { AppTab, NewsItem, TourLocation } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [preFilterCollege, setPreFilterCollege] = useState<string>('');
  
  // Modals view states
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<TourLocation | null>(null);

  // Render tab contents with framer-motion fades
  const renderTabContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full flex-1"
          >
            <HomeTab
              setActiveTab={setActiveTab}
              setPreFilterCollege={setPreFilterCollege}
              onNewsClick={setSelectedNews}
            />
          </motion.div>
        );
      case 'admissions':
        return (
          <motion.div
            key="admissions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full flex-1"
          >
            <AdmissionsTab />
          </motion.div>
        );
      case 'academics':
        return (
          <motion.div
            key={`academics-${preFilterCollege}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full flex-1"
          >
            <AcademicsTab 
              initialFilterCollege={preFilterCollege} 
            />
          </motion.div>
        );
      case 'life':
        return (
          <motion.div
            key="life"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full flex-1"
          >
            <LifeTab onLocationClick={setSelectedLocation} />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative pb-24 md:pb-28">
      {/* Universal Top Bar with Drawer inside */}
      <TopAppBar
        setActiveTab={setActiveTab}
        setPreFilterCollege={setPreFilterCollege}
        onNewsClick={setSelectedNews}
        onLocationClick={setSelectedLocation}
      />

      {/* Main Container viewport */}
      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          {renderTabContent()}
        </AnimatePresence>
      </main>

      {/* Floating Bottom Nav menu */}
      <BottomNavBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        setPreFilterCollege={setPreFilterCollege}
      />

      {/* Universal Overlay Modals details */}
      <AnimatePresence>
        {selectedNews && (
          <NewsModal
            item={selectedNews}
            onClose={() => setSelectedNews(null)}
          />
        )}
        
        {selectedLocation && (
          <CampusTourModal
            location={selectedLocation}
            onClose={() => setSelectedLocation(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
