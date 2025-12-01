export default function Sidebar() {
  return (
    <aside className="space-y-2">
      {/* Profile Language */}
      <div className="bg-white rounded-lg border border-gray-300 p-4">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-base font-semibold text-gray-900">Profile language</h3>
          <button className="text-gray-600 hover:text-gray-900">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
              <path d="M12.146 6.354l-4 4a.5.5 0 01-.707 0l-4-4a.5.5 0 11.707-.708L8 9.293l3.854-3.647a.5.5 0 01.707.708z"/>
            </svg>
          </button>
        </div>
        <p className="text-sm text-gray-900">English</p>
      </div>

      {/* Public Profile & URL */}
      <div className="bg-white rounded-lg border border-gray-300 p-4">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-base font-semibold text-gray-900">Public profile & URL</h3>
          <button className="text-gray-600 hover:text-gray-900">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
              <path d="M12.146 6.354l-4 4a.5.5 0 01-.707 0l-4-4a.5.5 0 11.707-.708L8 9.293l3.854-3.647a.5.5 0 01.707.708z"/>
            </svg>
          </button>
        </div>
        <p className="text-sm text-gray-900 break-all">
          www.linkedin.com/in/regmisatyam
        </p>
      </div>

      {/* Resources */}
      <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-xs font-semibold text-gray-600 uppercase">Resources</h3>
        </div>
        <button className="w-full p-4 text-left hover:bg-gray-50 flex items-center gap-2 border-b border-gray-200">
          <span className="text-lg">👁️</span>
          <div>
            <p className="text-sm font-semibold text-gray-900">Creator mode</p>
            <p className="text-xs text-gray-600">Off</p>
          </div>
        </button>
        <button className="w-full p-4 text-left hover:bg-gray-50 flex items-center gap-2">
          <span className="text-lg">👥</span>
          <div>
            <p className="text-sm font-semibold text-gray-900">My network</p>
            <p className="text-xs text-gray-600">Manage your connections and interests</p>
          </div>
        </button>
      </div>

      {/* LinkedIn Ads */}
      <div className="bg-white rounded-lg border border-gray-300 p-4 text-center">
        <div className="mb-3">
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-full mx-auto flex items-center justify-center text-2xl">
            💡
          </div>
        </div>
        <p className="text-xs text-gray-600 mb-3">
          Unlock unlimited access to learning with LinkedIn Learning
        </p>
        <button className="text-sm text-[#0a66c2] font-semibold hover:underline">
          Try for free
        </button>
      </div>
    </aside>
  );
}

