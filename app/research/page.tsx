import LinkedInNav from '../components/LinkedInNav';
import BottomMessageSection from '../components/BottomMessageSection';

export default function ResearchPage() {
  const publications = [
    {
      title: "Advanced Machine Learning Techniques for Natural Language Processing",
      authors: ["Satyam Regmi", "John Doe", "Jane Smith"],
      journal: "Journal of Artificial Intelligence Research",
      year: "2025",
      volume: "Vol. 45, Issue 2",
      pages: "pp. 123-145",
      citations: 0,
      abstract: "This paper explores novel approaches to NLP using transformer architectures and their applications in real-world scenarios. We present a comprehensive analysis of attention mechanisms and their impact on model performance across multiple languages.",
      tags: ["Machine Learning", "NLP", "Transformers", "Deep Learning"],
      doi: "10.1234/jair.2024.001",
      pdfLink: "#",
      category: "AI & Machine Learning",
      status: "Published"
    },
   
  ];

  const researchInterests = [
    "Artificial Intelligence & Machine Learning",
    "Natural Language Processing",
    "LaTeX",
    "Computer Vision & Image Processing",
  ];

  const collaborations = [
    { institution: "Caldwell University", role: "Research Assistant at CogAI Lab", period: "2025 - Present" },
  ];

  return (
    <div className="min-h-screen bg-[#f3f2ef]">
      <LinkedInNav />
      
      <main className="max-w-[1128px] mx-auto px-4 py-6 pb-20 md:pb-6">
        {/* Header */}
        <div className="bg-white rounded-lg border border-gray-300 p-8 mb-6">
          <div className="flex items-start gap-6">
            <div className="text-6xl">📚</div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-3">Research Publications</h1>
              <p className="text-lg text-gray-600 mb-4">
                A collection of peer-reviewed research papers, conference proceedings, and ongoing research 
                in artificial intelligence, software engineering, and computer science.
              </p>
              {/* <div className="flex flex-wrap gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">15+</div>
                  <div className="text-sm text-gray-600">Publications</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">182</div>
                  <div className="text-sm text-gray-600">Citations</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">12</div>
                  <div className="text-sm text-gray-600">Collaborators</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">h-index: 8</div>
                  <div className="text-sm text-gray-600">Impact</div>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* Research Interests */}
        <div className="bg-white rounded-lg border border-gray-300 p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>🎯</span> Research Interests
          </h2>
          <div className="flex flex-wrap gap-3">
            {researchInterests.map((interest, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-200 hover:bg-blue-100 transition-colors"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Collaborations */}
        <div className="bg-white rounded-lg border border-gray-300 p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>🤝</span> Research Collaborations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {collaborations.map((collab, index) => (
              <div
                key={index}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all"
              >
                <h3 className="font-semibold text-gray-900 mb-1">{collab.institution}</h3>
                <p className="text-sm text-gray-600 mb-1">{collab.role}</p>
                <p className="text-xs text-gray-500">{collab.period}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Publications List */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span>📄</span> Publications
          </h2>

          <div className="space-y-4">
            {publications.map((paper, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-300 p-6 hover:shadow-xl transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-3xl">📄</span>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
                          {paper.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-1">
                          <span className="font-semibold">Authors:</span> {paper.authors.join(", ")}
                        </p>
                        <p className="text-sm text-gray-600 mb-1">
                          <span className="font-semibold italic">{paper.journal}</span> ({paper.year})
                        </p>
                        <p className="text-sm text-gray-600">
                          {paper.volume} • {paper.pages}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      paper.status === 'Published' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {paper.status}
                    </span>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{paper.citations}</div>
                      <div className="text-xs text-gray-600">Citations</div>
                    </div>
                  </div>
                </div>

                {/* Abstract */}
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Abstract</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {paper.abstract}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {paper.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">
                      <span className="font-semibold">DOI:</span> {paper.doi}
                    </span>
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                      {paper.category}
                    </span>
                  </div>
                  
                  <div className="flex gap-2">
                    <a
                      href={paper.pdfLink}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
                    >
                      <span>📥</span> PDF
                    </a>
                    <button className="px-4 py-2 border border-gray-600 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-semibold transition-colors">
                      Cite
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Resources */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Google Scholar */}
          <div className="bg-white rounded-lg border border-gray-300 p-6 hover:shadow-xl transition-all">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl">🎓</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Google Scholar</h3>
                <p className="text-sm text-gray-600">View complete publication profile</p>
              </div>
            </div>
            <a
              href="#"
              className="block w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold text-center transition-colors"
            >
              View Profile →
            </a>
          </div>

          {/* ResearchGate */}
          <div className="bg-white rounded-lg border border-gray-300 p-6 hover:shadow-xl transition-all">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl">🔬</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">ResearchGate</h3>
                <p className="text-sm text-gray-600">Connect and collaborate</p>
              </div>
            </div>
            <a
              href="#"
              className="block w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold text-center transition-colors"
            >
              Follow Research →
            </a>
          </div>
        </div>
      </main>

      <BottomMessageSection />
    </div>
  );
}
