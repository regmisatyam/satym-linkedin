'use client';

import { useState } from 'react';

export default function BottomMessageSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const conversations = [
    {
      name: 'Satyam Regmi',
      avatar: '👨‍💻',
      lastMessage: 'Hey! How are you doing?',
      time: 'now',
      unread: 1,
      online: true
    },
   
  ];

  if (isMinimized) {
    return (
      <div className="fixed bottom-0 right-6 z-40">
        <button
          onClick={() => setIsMinimized(false)}
          className="bg-white rounded-t-lg shadow-lg border border-gray-300 border-b-0 px-4 py-3 hover:bg-gray-50 flex items-center gap-3"
        >
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-200 to-blue-400 flex items-center justify-center text-lg">
              👨‍💻
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <span className="font-semibold text-gray-900">Messaging</span>
          <span className="ml-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
            3
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 right-6 z-40">
      <div className="bg-white rounded-t-lg shadow-2xl border border-gray-300 border-b-0 w-[360px] overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-200 to-blue-400 flex items-center justify-center text-lg">
                👨‍💻
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <h3 className="text-base font-semibold text-gray-900">Messaging</h3>
          </div>
          
          <div className="flex items-center gap-2">
            {/* More Options */}
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 16 16">
                <path d="M3 9.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm5 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm5 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"></path>
              </svg>
            </button>
            
            {/* New Message */}
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 16 16">
                <path d="M13.5 3h-11A1.5 1.5 0 001 4.5v7A1.5 1.5 0 002.5 13h11a1.5 1.5 0 001.5-1.5v-7A1.5 1.5 0 0013.5 3zM4 8.5v-1h8v1H4z"></path>
              </svg>
            </button>
            
            {/* Minimize/Expand */}
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <svg className={`w-5 h-5 text-gray-600 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 16 16">
                <path d="M1 11l7-7 7 7"></path>
              </svg>
            </button>
            
            {/* Close */}
            <button 
              onClick={() => setIsMinimized(true)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 16 16">
                <path d="M4.646 4.646a.5.5 0 01.708 0L8 7.293l2.646-2.647a.5.5 0 01.708.708L8.707 8l2.647 2.646a.5.5 0 01-.708.708L8 8.707l-2.646 2.647a.5.5 0 01-.708-.708L7.293 8 4.646 5.354a.5.5 0 010-.708z"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isExpanded && (
          <div className="px-4 py-3 border-b border-gray-200">
            <div className="relative">
              <input
                type="text"
                placeholder="Search messages"
                className="w-full pl-9 pr-3 py-2 bg-[#eef3f8] rounded-md text-sm outline-none focus:bg-white focus:ring-1 focus:ring-blue-500"
              />
              <svg className="w-4 h-4 absolute left-3 top-2.5 text-gray-600" fill="currentColor" viewBox="0 0 16 16">
                <path d="M14.56 12.44L11.3 9.18a5.51 5.51 0 10-2.12 2.12l3.26 3.26a1.5 1.5 0 102.12-2.12zM2.5 6.5a4 4 0 114 4 4 4 0 01-4-4z"></path>
              </svg>
            </div>
          </div>
        )}

        {/* Conversations List */}
        {isExpanded && (
          <div className="overflow-y-auto max-h-[400px]">
            {conversations.map((conversation, index) => (
              <button
                key={index}
                className="w-full px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-left flex items-start gap-3"
              >
                <div className="relative shrink-0">
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-200 to-blue-400 flex items-center justify-center text-xl">
                    {conversation.avatar}
                  </div>
                  {conversation.online && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="text-sm font-semibold text-gray-900 truncate">
                      {conversation.name}
                    </h4>
                    <span className="text-xs text-gray-500 ml-2 shrink-0">
                      {conversation.time}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate">
                      {conversation.lastMessage}
                    </p>
                    {conversation.unread > 0 && (
                      <span className="ml-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shrink-0">
                        {conversation.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Footer - View All Messages */}
        {isExpanded && (
          <div className="px-4 py-3 border-t border-gray-200 text-center">
            <button className="text-sm text-blue-600 font-semibold hover:underline">
              View all messages
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
