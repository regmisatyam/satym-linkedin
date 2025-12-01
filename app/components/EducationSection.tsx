export default function EducationSection() {
  const education = [
    {
      logo: '🎓',
      school: 'Caldwell University',
      degree: 'Bachelor of Science - BS, Computer Science',
      duration: '2016 - 2020',
      description: 'GPA: 3.8/4.0. Focused on software engineering, data structures, algorithms, and machine learning. Active member of the Computer Science Club.'
    },
    {
      logo: '🏫',
      school: 'Online Courses & Certifications',
      degree: 'Various Technical Certifications',
      duration: '2020 - Present',
      description: 'Completed multiple professional certifications in AWS, Machine Learning, Advanced React, and Cloud Architecture.'
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6 mb-2">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Education</h2>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <div key={index} className="flex gap-3 pb-6 border-b border-gray-200 last:border-b-0 last:pb-0">
            <div className="w-12 h-12 flex-shrink-0 text-3xl">
              {edu.logo}
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold text-gray-900">{edu.school}</h3>
              <p className="text-sm text-gray-900">{edu.degree}</p>
              <p className="text-sm text-gray-600 mb-2">{edu.duration}</p>
              {edu.description && (
                <p className="text-sm text-gray-900 leading-relaxed">{edu.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

