import LinkedInNav from '../components/LinkedInNav';
import BottomMessageSection from '../components/BottomMessageSection';

export default function ProjectsPage() {
  const featuredProjects = [
    {
      title: "LLAMA Web Builder",
      description: "Build Websites from Images and Voice command with AI. Revolutionary tool that transforms visual designs and voice commands into functional websites.",
      tags: ["Web", "AI", "Next.js", "LLAMA", "Image to Code", "Voiice Code AI"],
      icon: "🚀",
      gradient: "from-purple-500 to-pink-500",
      visitLink: "#",
      codeLink: "#",
      featured: true,
      category: "AI & Innovation"
    },
    {
      title: "GAgent",
      description: "Smart Personal Assistant for Google Services and Daily Tasks. Intelligent automation for your everyday workflows with AI integration.",
      tags: ["AI", "Web", "Next.js", "Node.js", "Firebase", "GAuth"],
      icon: "🤖",
      gradient: "from-blue-500 to-cyan-500",
      visitLink: "#",
      codeLink: "#",
      featured: true,
      category: "AI & Innovation"
    },
    {
      title: "Guide of Visa",
      description: "Website that guides through visa process for different countries. Tracks Application and AI powered visa Interview preparation.",
      tags: ["Web", "AI", "Python", "Remix", "Supabase", "API", "GAuth"],
      icon: "✈️",
      gradient: "from-green-500 to-emerald-500",
      visitLink: "#",
      codeLink: "#",
      featured: true,
      category: "AI & Innovation"
    },
  ];

  const majorProjects = [
    {
      title: "Teletech Nepal",
      description: "A full-stack blogging platform with authentication, user dashboard, and comprehensive admin panel.",
      tags: ["Web", "Next.js", "Node.js", "PostgreSQL", "Prisma"],
      icon: "📝",
      gradient: "from-indigo-500 to-purple-500",
      visitLink: "#",
      codeLink: "#",
      category: "Full-Stack"
    },
    {
      title: "All Nepali News",
      description: "Short, Fast, Authentic news application. Mobile and web platform for real-time news delivery.",
      tags: ["Mobile", "Web", "Java", "Python", "React Native", "Firebase"],
      icon: "📰",
      gradient: "from-red-500 to-orange-500",
      visitLink: "#",
      codeLink: "#",
      category: "Mobile & Web"
    },
    {
      title: "Text to Speech",
      description: "Converts any language text to Speech. Accessible through Hugging Face Studio and API.",
      tags: ["AI", "Hugging Face", "TTS", "Python"],
      icon: "🔊",
      gradient: "from-yellow-500 to-orange-500",
      visitLink: "#",
      codeLink: "#",
      category: "AI Tools"
    },
    {
      title: "SBP - Content Management System",
      description: "CMS built on pure PHP with MySQL. Fast, low storage, and compatible with Apache or Nginx servers.",
      tags: ["Web", "CMS", "PHP", "MySQL"],
      icon: "📦",
      gradient: "from-gray-600 to-gray-800",
      visitLink: "#",
      codeLink: "#",
      category: "Backend & CMS"
    },
    {
      title: "Fav Icon From Url",
      description: "Extract website favicons from URL and provides favicon link in JSON format. Simple yet powerful scraping tool.",
      tags: ["Web", "Python", "Scraping"],
      icon: "🔍",
      gradient: "from-teal-500 to-cyan-500",
      visitLink: "#",
      codeLink: "#",
      category: "Web Tools"
    },
  ];

  const webTools = [
    {
      title: "Images to PDF Converter",
      description: "Convert multiple images to PDF for free.",
      icon: "📄",
      visitLink: "#"
    },
    {
      title: "Resume Builder",
      description: "Create your resume in less than two minutes for free.",
      icon: "📋",
      visitLink: "#"
    },
    {
      title: "Currency Converter",
      description: "Convert currency with realtime forex exchange rates.",
      icon: "💱",
      visitLink: "#"
    },
    {
      title: "Calculator with History",
      description: "Simple Calculator with History saved in local storage.",
      icon: "🔢",
      visitLink: "#"
    },
    {
      title: "PDF to Image Converter",
      description: "Convert your PDF document to Image.",
      icon: "🖼️",
      visitLink: "#"
    },
    {
      title: "Privacy Policy Generator",
      description: "Generate Privacy Policy for your website, apps and games for free.",
      icon: "📜",
      visitLink: "#"
    },
  ];

  const mobileGames = [
    {
      title: "Guess By Image",
      description: "Android Game to guess popular logos. Test your recognition skills!",
      icon: "🎮",
      downloadLink: "#"
    },
    {
      title: "Hangman: Word Guess",
      description: "Our childhood favourite game. Guess the word with hints!",
      icon: "🎯",
      downloadLink: "#"
    },
  ];

  const websites = [
    {
      title: "My Website",
      description: "Website where you find all the stuffs created by me!",
      icon: "🌐",
      visitLink: "#"
    },
    {
      title: "Satyam Games",
      description: "Website of our organic games. Once visit its free😁.",
      icon: "🎲",
      visitLink: "#"
    },
    {
      title: "Satyam Blogs - NextJs",
      description: "Blog website made using NextJs with Satyam Blog API.",
      icon: "✍️",
      visitLink: "#"
    },
  ];

  const mobileApps = [
    {
      title: "AllNepaliNews",
      description: "Get the latest news from all over Nepal. Aggregates news from different media sources.",
      icon: "📱",
      downloadLink: "#"
    },
    {
      title: "Phonebook Nepal",
      description: "All emergency contacts at one app. Access over 1300+ phone numbers.",
      icon: "📞",
      downloadLink: "#"
    },
  ];

  return (
    <div className="min-h-screen bg-[#f3f2ef]">
      <LinkedInNav />
      
      <main className="max-w-[1128px] mx-auto px-4 py-6 pb-20 md:pb-6">
        {/* Header */}
        <div className="bg-white rounded-lg border border-gray-300 p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">My Projects</h1>
          <p className="text-lg text-gray-600">
            A comprehensive collection of applications, tools, and innovations I've built. 
            From AI-powered solutions to practical web tools and mobile applications.
          </p>
          <div className="flex gap-4 mt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">30+</div>
              <div className="text-sm text-gray-600">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">8</div>
              <div className="text-sm text-gray-600">AI Tools</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">5</div>
              <div className="text-sm text-gray-600">Full-Stack Apps</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">4</div>
              <div className="text-sm text-gray-600">Mobile Apps</div>
            </div>
          </div>
        </div>

        {/* Featured Projects */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>⭐</span> Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-300 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`h-2 bg-linear-to-r ${project.gradient}`}></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-5xl">{project.icon}</div>
                    <span className="px-3 py-1 bg-linear-to-r from-yellow-400 to-orange-500 text-white rounded-full text-xs font-bold">
                      FEATURED
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <a
                      href={project.visitLink}
                      className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold text-center transition-colors"
                    >
                      Visit →
                    </a>
                    <a
                      href={project.codeLink}
                      className="flex-1 px-4 py-2 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg text-sm font-semibold text-center transition-colors"
                    >
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Major Projects */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Major Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {majorProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-300 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{project.icon}</div>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <a
                    href={project.visitLink}
                    className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold text-center"
                  >
                    Visit
                  </a>
                  <a
                    href={project.codeLink}
                    className="flex-1 px-3 py-2 border border-gray-600 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-semibold text-center"
                  >
                    Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Web Tools */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Web Tools & Utilities</h2>
          <div className="bg-white rounded-lg border border-gray-300 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {webTools.map((tool, index) => (
                <a
                  key={index}
                  href={tool.visitLink}
                  className="flex items-center gap-3 p-4 rounded-lg hover:bg-gray-50 border border-gray-200 transition-all"
                >
                  <span className="text-3xl">{tool.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm">{tool.title}</h4>
                    <p className="text-xs text-gray-600">{tool.description}</p>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Games */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Mobile Games</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mobileGames.map((game, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-300 p-6 hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{game.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{game.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{game.description}</p>
                    <a
                      href={game.downloadLink}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold"
                    >
                      <span>📥</span> Download
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Websites */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Websites & Portfolios</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {websites.map((site, index) => (
              <a
                key={index}
                href={site.visitLink}
                className="bg-white rounded-lg border border-gray-300 p-6 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="text-4xl mb-3">{site.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{site.title}</h3>
                <p className="text-sm text-gray-600">{site.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Mobile Apps */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Mobile Applications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mobileApps.map((app, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-300 p-6 hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{app.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{app.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{app.description}</p>
                    <a
                      href={app.downloadLink}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold"
                    >
                      Download App
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomMessageSection />
    </div>
  );
}
