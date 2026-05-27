/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, School, Landmark, Compass, Award } from 'lucide-react';
import { AppTab } from '../types';

interface BottomNavBarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  setPreFilterCollege: (college: string) => void;
}

export default function BottomNavBar({ 
  activeTab, 
  setActiveTab, 
  setPreFilterCollege 
}: BottomNavBarProps) {
  const tabs = [
    { id: 'home' as AppTab, label: 'Home', icon: Home },
    { id: 'admissions' as AppTab, label: 'Admissions', icon: School },
    { id: 'academics' as AppTab, label: 'Academics', icon: Landmark },
    { id: 'life' as AppTab, label: 'Life', icon: Compass }
  ];

  const handleTabClick = (tabId: AppTab) => {
    if (tabId !== 'academics') {
      setPreFilterCollege('');
    }
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full z-30 flex justify-around items-center px-4 py-3 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.06)] border-t border-soft-gray">
      <div className="w-full max-w-lg mx-auto flex justify-between items-center h-12">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1.5 transition-all outline-none ${
                isActive
                  ? 'text-cju-bright-blue'
                  : 'text-on-surface-variant hover:text-cju-deep-blue'
              }`}
              id={`nav-tab-${tab.id}`}
            >
              <div className={`p-1 px-4 rounded-full flex items-center justify-center transition-colors ${
                isActive 
                  ? 'bg-cju-bright-blue/10' 
                  : 'bg-transparent'
              }`}>
                <IconComponent className={`h-5 w-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.5]'}`} />
              </div>
              <span className={`text-[10px] tracking-wider mt-1.5 font-medium ${isActive ? 'font-bold' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
