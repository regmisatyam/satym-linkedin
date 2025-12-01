'use client';

import Link from 'next/link'
import { useState, useRef, useEffect } from 'react';

export default function LinkedInNav() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };

    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications]);

  return (
    <>
      {/* Top Navigation - Desktop & Mobile */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1128px] mx-auto px-4">
          <div className="flex items-center justify-between h-[52px]">
            {/* Left side - Logo & Search */}
            <div className="flex items-center gap-2 flex-1">
              <Link href="/">
                <div className="w-[34px] h-[34px] bg-[#0a66c2] rounded flex items-center justify-center cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
                  </svg>
                </div>
              </Link>
              
              {/* Desktop Search */}
              <div className="relative hidden md:block">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-[280px] h-[34px] pl-10 pr-3 bg-[#eef3f8] rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-black"
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 absolute left-3 top-2.5 text-gray-600" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M14.56 12.44L11.3 9.18a5.51 5.51 0 10-2.12 2.12l3.26 3.26a1.5 1.5 0 102.12-2.12zM2.5 6.5a4 4 0 114 4 4 4 0 01-4-4z"></path>
                </svg>
              </div>

              {/* Mobile Search Button */}
              <button 
                onClick={() => setShowMobileSearch(!showMobileSearch)}
                className="md:hidden p-2 hover:bg-gray-100 rounded"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M14.56 12.44L11.3 9.18a5.51 5.51 0 10-2.12 2.12l3.26 3.26a1.5 1.5 0 102.12-2.12zM2.5 6.5a4 4 0 114 4 4 4 0 01-4-4z"></path>
                </svg>
              </button>
            </div>

          {/* Right side - Navigation Icons - Desktop Only */}
          <div className="hidden md:flex items-center">
            {/* Home */}
            <Link href="/">
            <button className="flex flex-col items-center justify-center px-3 py-1 hover:bg-gray-100 rounded relative min-w-[80px]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 9v2h-2v7a3 3 0 01-3 3h-4v-6h-4v6H6a3 3 0 01-3-3v-7H1V9l11-7 5 3.18V2h3v5.09z"></path>
              </svg>
              <span className="text-xs text-gray-700 mt-0.5">Home</span>
            </button>
            </Link>

            {/* My Projects */}
            <Link href="/projects" >
            <button className="flex flex-col items-center justify-center px-3 py-1 hover:bg-gray-100 rounded relative min-w-[80px]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 16v6H3v-6a3 3 0 013-3h3a3 3 0 013 3zm5.5-3A3.5 3.5 0 1014 9.5a3.5 3.5 0 003.5 3.5zm1 2h-2a2.5 2.5 0 00-2.5 2.5V22h7v-4.5a2.5 2.5 0 00-2.5-2.5zM7.5 2A4.5 4.5 0 1012 6.5 4.49 4.49 0 007.5 2z"></path>
              </svg>
              <span className="absolute top-1 right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-semibold">22</span>
              <span className="text-xs text-gray-700 mt-0.5">My Projects</span>
            </button>
            </Link>

            {/* Research */}
            <Link href="/research" >
            <button className="flex flex-col items-center justify-center px-3 py-1 hover:bg-gray-100 rounded relative min-w-[80px]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17 6V5a3 3 0 00-3-3h-4a3 3 0 00-3 3v1H2v4a3 3 0 003 3h14a3 3 0 003-3V6zM9 5a1 1 0 011-1h4a1 1 0 011 1v1H9zm10 9a4 4 0 003-1.38V17a3 3 0 01-3 3H5a3 3 0 01-3-3v-4.38A4 4 0 005 14z"></path>
              </svg>
              <span className="text-xs text-gray-700 mt-0.5">Research</span>
            </button>
            </Link>

            {/* Messaging */}
            <button className="flex flex-col items-center justify-center px-3 py-1 hover:bg-gray-100 rounded relative min-w-[80px]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 4H8a7 7 0 000 14h4v4l8.16-5.39A6.78 6.78 0 0023 11a7 7 0 00-7-7zm-8 8.25A1.25 1.25 0 119.25 11 1.25 1.25 0 018 12.25zm4 0A1.25 1.25 0 1113.25 11 1.25 1.25 0 0112 12.25zm4 0A1.25 1.25 0 1117.25 11 1.25 1.25 0 0116 12.25z"></path>
              </svg>
              <span className="absolute top-1 right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-semibold">1</span>
              <span className="text-xs text-gray-700 mt-0.5">Messaging</span>
            </button>

            {/* Notifications */}
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`flex flex-col items-center justify-center px-3 py-1 hover:bg-gray-100 rounded relative min-w-[80px] ${showNotifications ? 'bg-gray-100' : ''}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 19h-8.28a2 2 0 11-3.44 0H2v-1a4.52 4.52 0 011.17-2.83l1-1.17h15.7l1 1.17A4.42 4.42 0 0122 18zM18.21 7.44A6.27 6.27 0 0012 2a6.27 6.27 0 00-6.21 5.44L5 13h14z"></path>
                </svg>
                <span className="absolute top-1 right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-semibold">1</span>
                <span className="text-xs text-gray-700 mt-0.5">Notifications</span>
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute top-full right-0 mt-2 w-[400px] bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden animate-slideDown z-50">
                  {/* Header */}
                  <div className="p-4 border-b border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-900">Notifications</h3>
                  </div>

                  {/* Notifications List */}
                  <div className="max-h-[500px] overflow-y-auto">
                    {/* Notification Item 1 */}
                    <div className="p-4 hover:bg-gray-50 border-b border-gray-100 cursor-pointer relative">
                      <div className="flex gap-3">
                        <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-200 to-blue-400 flex items-center justify-center text-xl shrink-0">
                          👨‍💻
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 mb-1">
                            <span className="font-semibold">Hello Visitor</span> Welcome to my Portfolio.
                          </p>
                          <p className="text-xs text-blue-600 mb-1">Now</p>
                        </div>
                        <div className="w-2 h-2 bg-blue-600 rounded-full shrink-0 mt-2"></div>
                      </div>
                    </div>

                    

                  

                  
                  </div>

                  {/* Footer */}
                  <div className="p-3 border-t border-gray-200 text-center">
                    <button className="text-sm text-blue-600 font-semibold hover:underline">
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="border-l border-gray-300 h-10 mx-2"></div>

            {/* Me */}
            <button className="flex flex-col items-center justify-center px-3 py-1 hover:bg-gray-100 rounded min-w-[80px]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 5a3 3 0 11-3 3 3 3 0 013-3zm6 11a1 1 0 01-1 1H7a1 1 0 01-1-1v-.15a3 3 0 013-3h4a3 3 0 013 3z"></path>
              </svg>
              <div className="flex items-center gap-0.5">
                <span className="text-xs text-gray-700">Me</span>
                <svg className="w-3 h-3 text-gray-600" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 11L3 6h10z"></path>
                </svg>
              </div>
            </button>

            {/* For Business */}
            <button className="flex flex-col items-center justify-center px-3 py-1 hover:bg-gray-100 rounded min-w-[90px]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 3h4v4H3zm7 4h4V3h-4zm7-4v4h4V3zM3 14h4v-4H3zm7 0h4v-4h-4zm7 0h4v-4h-4zM3 21h4v-4H3zm7 0h4v-4h-4zm7 0h4v-4h-4z"></path>
              </svg>
              <span className="text-xs text-gray-700">For Business</span>
            </button>
            <button className="ml-2 px-3 py-1 text-xs text-amber-700 hover:bg-amber-50 rounded font-medium border border-amber-700">
              Try Premium for $0
            </button>
          </div>

          {/* Mobile - Messaging & Notifications Only */}
          <div className="flex md:hidden items-center gap-2">
            {/* Messaging */}
            <button className="relative p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 4H8a7 7 0 000 14h4v4l8.16-5.39A6.78 6.78 0 0023 11a7 7 0 00-7-7zm-8 8.25A1.25 1.25 0 119.25 11 1.25 1.25 0 018 12.25zm4 0A1.25 1.25 0 1113.25 11 1.25 1.25 0 0112 12.25zm4 0A1.25 1.25 0 1117.25 11 1.25 1.25 0 0116 12.25z"></path>
              </svg>
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-semibold">1</span>
            </button>

            {/* Notifications */}
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 19h-8.28a2 2 0 11-3.44 0H2v-1a4.52 4.52 0 011.17-2.83l1-1.17h15.7l1 1.17A4.42 4.42 0 0122 18zM18.21 7.44A6.27 6.27 0 0012 2a6.27 6.27 0 00-6.21 5.44L5 13h14z"></path>
              </svg>
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-semibold">1</span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar (Expandable) */}
        {showMobileSearch && (
          <div className="md:hidden px-4 pb-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="w-full h-[34px] pl-10 pr-3 bg-[#eef3f8] rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-black"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 absolute left-3 top-2.5 text-gray-600" fill="currentColor" viewBox="0 0 16 16">
                <path d="M14.56 12.44L11.3 9.18a5.51 5.51 0 10-2.12 2.12l3.26 3.26a1.5 1.5 0 102.12-2.12zM2.5 6.5a4 4 0 114 4 4 4 0 01-4-4z"></path>
              </svg>
            </div>
          </div>
        )}
        </div>
      </nav>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
        <div className="flex items-center justify-around h-[56px] px-2">
          {/* Home */}
          <Link href="/" className="flex-1">
            <button className="flex flex-col items-center justify-center w-full py-1 hover:bg-gray-50 rounded">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 9v2h-2v7a3 3 0 01-3 3h-4v-6h-4v6H6a3 3 0 01-3-3v-7H1V9l11-7 5 3.18V2h3v5.09z"></path>
              </svg>
              <span className="text-xs text-gray-700 mt-1">Home</span>
            </button>
          </Link>

          {/* My Projects */}
          <Link href="/projects" className="flex-1">
            <button className="flex flex-col items-center justify-center w-full py-1 hover:bg-gray-50 rounded relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 16v6H3v-6a3 3 0 013-3h3a3 3 0 013 3zm5.5-3A3.5 3.5 0 1014 9.5a3.5 3.5 0 003.5 3.5zm1 2h-2a2.5 2.5 0 00-2.5 2.5V22h7v-4.5a2.5 2.5 0 00-2.5-2.5zM7.5 2A4.5 4.5 0 1012 6.5 4.49 4.49 0 007.5 2z"></path>
              </svg>
              <span className="absolute top-0 right-4 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-semibold">22</span>
              <span className="text-xs text-gray-700 mt-1">Projects</span>
            </button>
          </Link>

          {/* Research */}
          <Link href="/research" className="flex-1">
            <button className="flex flex-col items-center justify-center w-full py-1 hover:bg-gray-50 rounded">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17 6V5a3 3 0 00-3-3h-4a3 3 0 00-3 3v1H2v4a3 3 0 003 3h14a3 3 0 003-3V6zM9 5a1 1 0 011-1h4a1 1 0 011 1v1H9zm10 9a4 4 0 003-1.38V17a3 3 0 01-3 3H5a3 3 0 01-3-3v-4.38A4 4 0 005 14z"></path>
              </svg>
              <span className="text-xs text-gray-700 mt-1">Research</span>
            </button>
          </Link>

          {/* Messaging */}
          <button className="flex flex-col items-center justify-center flex-1 py-1 hover:bg-gray-50 rounded relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16 4H8a7 7 0 000 14h4v4l8.16-5.39A6.78 6.78 0 0023 11a7 7 0 00-7-7zm-8 8.25A1.25 1.25 0 119.25 11 1.25 1.25 0 018 12.25zm4 0A1.25 1.25 0 1113.25 11 1.25 1.25 0 0112 12.25zm4 0A1.25 1.25 0 1117.25 11 1.25 1.25 0 0116 12.25z"></path>
            </svg>
            <span className="absolute top-0 right-4 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-semibold">1</span>
            <span className="text-xs text-gray-700 mt-1">Messaging</span>
          </button>

          {/* Me */}
          <button className="flex flex-col items-center justify-center flex-1 py-1 hover:bg-gray-50 rounded">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 5a3 3 0 11-3 3 3 3 0 013-3zm6 11a1 1 0 01-1 1H7a1 1 0 01-1-1v-.15a3 3 0 013-3h4a3 3 0 013 3z"></path>
            </svg>
            <span className="text-xs text-gray-700 mt-1">Me</span>
          </button>
        </div>
      </nav>
    </>
  );
}

