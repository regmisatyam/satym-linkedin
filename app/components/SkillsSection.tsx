export default function SkillsSection() {
  const skills = [
    { name: 'JavaScript', endorsements: 47 },
    { name: 'React.js', endorsements: 42 },
    { name: 'Node.js', endorsements: 38 },
    { name: 'Python', endorsements: 35 },
    { name: 'TypeScript', endorsements: 32 },
    { name: 'Next.js', endorsements: 28 },
    { name: 'Machine Learning', endorsements: 25 },
    { name: 'AWS', endorsements: 22 },
    { name: 'MongoDB', endorsements: 20 },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6 mb-2">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Skills</h2>
        <button className="text-[#0a66c2] font-semibold text-sm hover:underline">
          See all skills →
        </button>
      </div>

      <div className="space-y-4">
        {skills.slice(0, 3).map((skill, index) => (
          <div key={index} className="pb-4 border-b border-gray-200 last:border-b-0">
            <h3 className="text-base font-semibold text-gray-900 mb-1">{skill.name}</h3>
            <p className="text-sm text-gray-600">
              {skill.endorsements} endorsements
            </p>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 border border-gray-600 text-gray-600 rounded-full font-semibold text-sm hover:bg-gray-100">
        Show all {skills.length} skills →
      </button>
    </div>
  );
}

