export default function ProfileCard() {
  return (
    <div className="bg-white rounded-lg border border-gray-300 overflow-hidden mb-2">
      {/* Cover Photo */}
      <div className="relative">
        <div className="h-[200px] bg-gradient-to-br from-slate-400 to-slate-500"></div>
        
        {/* Profile Picture - Overlapping */}
        <div className="absolute -bottom-16 left-6">
          <div className="w-[152px] h-[152px] rounded-full border-4 border-white bg-white overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center text-5xl">
              👨‍💻
            </div>
          </div>
        </div>

        {/* Camera Icon for cover */}
        <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 shadow-md">
          <span className="text-lg">📷</span>
        </button>
      </div>

      {/* Profile Info */}
      <div className="pt-16 px-6 pb-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 flex items-center gap-2">
              Satyam Regmi
              <span className="text-blue-600">✓</span>
            </h1>
            <p className="text-base text-gray-900 mt-1">
              All Nepali News
            </p>
          </div>
          <div className="flex items-center gap-2">
            <img 
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect fill='%23dc2626' width='48' height='48'/%3E%3Ctext x='24' y='30' font-size='20' text-anchor='middle' fill='white'%3EANM%3C/text%3E%3C/svg%3E"
              alt="All Nepali News"
              className="w-12 h-12 rounded"
            />
            <span className="text-sm font-semibold text-gray-900">All Nepali News</span>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-1">
          Caldwell, New Jersey, United States · <a href="#" className="text-blue-600 hover:underline font-semibold">Contact info</a>
        </p>
        
        <a href="#" className="text-sm text-blue-600 hover:underline font-semibold flex items-center gap-1">
          Welcome to My Portfolio
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 16 16">
            <path d="M9 1.5l5 5-5 5m4-5H2" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          </svg>
        </a>

        <div className="mt-3 mb-4">
          <a href="https://www.linkedin.com/in/regmisatyam" className="text-sm text-blue-600 hover:underline font-semibold">LinkedIn</a>
          <span className="text-gray-600 mx-1">·</span>
          <a href="https://github.com/regmisatyam" className="text-sm text-blue-600 hover:underline font-semibold">Github</a>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 flex-wrap">
          <button className="px-4 py-1.5 bg-[#0a66c2] text-white rounded-full font-semibold text-sm hover:bg-[#004182]">
            Connect
          </button>
          <button className="px-4 py-1.5 border border-[#0a66c2] text-[#0a66c2] rounded-full font-semibold text-sm hover:bg-blue-50">
            Resume
          </button>
          <button className="px-4 py-1.5 border border-gray-600 text-gray-600 rounded-full font-semibold text-sm hover:bg-gray-100">
            Projects
          </button>
          <button className="px-4 py-1.5 border border-gray-600 text-gray-600 rounded-full font-semibold text-sm hover:bg-gray-100">
            Research
          </button>
        </div>
      </div>

      {/* Open to Section */}
      <div className="mx-4 mb-4 bg-blue-50 rounded-lg p-4 border border-blue-100">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-gray-900 mb-1">
              Open to volunteer for these causes
            </h3>
            <p className="text-sm text-gray-600">
              Animal Welfare, Education, Science and Technol...
            </p>
            <a href="#" className="text-sm text-blue-600 hover:underline font-semibold mt-1 inline-block">
              Show details
            </a>
          </div>
          <button className="p-2 hover:bg-blue-100 rounded">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
              <path d="M3.5 8a.5.5 0 01.5-.5h8a.5.5 0 010 1H4a.5.5 0 01-.5-.5z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Show recruiters section */}
      <div className="mx-4 mb-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm text-gray-900">
              <span className="font-semibold">Show recruiters you're open to work</span> — you control who sees this.
            </p>
            <a href="#" className="text-sm text-blue-600 hover:underline font-semibold mt-1 inline-block">
              Get started
            </a>
          </div>
          <button className="ml-4 text-gray-600 hover:bg-gray-200 rounded p-1">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
              <path d="M4.646 4.646a.5.5 0 01.708 0L8 7.293l2.646-2.647a.5.5 0 01.708.708L8.707 8l2.647 2.646a.5.5 0 01-.708.708L8 8.707l-2.646 2.647a.5.5 0 01-.708-.708L7.293 8 4.646 5.354a.5.5 0 010-.708z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

