export default function ExperienceSection() {
  const experiences = [
    {
      logo: '📰',
      title: 'Software Developer',
      company: 'All Nepali News',
      type: 'Full-time',
      duration: 'Jan 2023 - Present · 1 yr 11 mos',
      location: 'Caldwell, New Jersey, United States',
      description: 'Developing and maintaining web applications, implementing new features, and optimizing performance for millions of users. Working with modern technologies including React, Next.js, Node.js, and cloud infrastructure.'
    },
    {
      logo: '💻',
      title: 'Full Stack Developer',
      company: 'Tech Innovations Inc.',
      type: 'Full-time',
      duration: 'Jun 2021 - Dec 2022 · 1 yr 7 mos',
      location: 'Remote',
      description: 'Built scalable web applications using MERN stack. Led the development of multiple client projects, mentored junior developers, and implemented CI/CD pipelines.'
    },
    {
      logo: '🚀',
      title: 'Junior Developer',
      company: 'StartUp Labs',
      type: 'Full-time',
      duration: 'Mar 2020 - May 2021 · 1 yr 3 mos',
      location: 'New York, United States',
      description: 'Contributed to the development of web applications, worked on frontend and backend features, and collaborated with cross-functional teams to deliver high-quality products.'
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6 mb-2">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Experience</h2>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div key={index} className="flex gap-3 pb-6 border-b border-gray-200 last:border-b-0 last:pb-0">
            <div className="w-12 h-12 flex-shrink-0 text-3xl">
              {exp.logo}
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold text-gray-900">{exp.title}</h3>
              <p className="text-sm text-gray-900">{exp.company} · {exp.type}</p>
              <p className="text-sm text-gray-600 mb-2">{exp.duration}</p>
              <p className="text-sm text-gray-600 mb-2">{exp.location}</p>
              {exp.description && (
                <p className="text-sm text-gray-900 leading-relaxed">{exp.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

