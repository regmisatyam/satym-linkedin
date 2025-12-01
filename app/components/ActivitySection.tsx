export default function ActivitySection() {
  const activities = [
    {
      type: 'post',
      text: 'Excited to share my latest research on advanced machine learning techniques...',
      time: '1w',
      engagement: '45 reactions · 12 comments'
    },
    {
      type: 'post',
      text: 'Just published a new blog post about building scalable web applications with Next.js 14',
      time: '2w',
      engagement: '78 reactions · 23 comments'
    },
    {
      type: 'comment',
      text: 'Great insights on cloud architecture patterns!',
      time: '3w',
      engagement: '15 reactions'
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6 mb-2">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Activity</h2>
        <button className="text-[#0a66c2] font-semibold text-sm hover:underline">
          See all activity →
        </button>
      </div>
      
      <p className="text-sm text-gray-600 mb-4">352 followers</p>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="border-t border-gray-200 pt-4 first:border-t-0 first:pt-0">
            <div className="flex gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center text-xl flex-shrink-0">
                👨‍💻
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900 mb-1">
                  <span className="font-semibold">Satyam</span> {activity.type === 'post' ? 'posted this' : 'commented on this'}
                </p>
                <p className="text-xs text-gray-600 mb-2">{activity.time}</p>
                <p className="text-sm text-gray-900 mb-2">{activity.text}</p>
                <p className="text-xs text-gray-600">{activity.engagement}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 border border-gray-600 text-gray-600 rounded-full font-semibold text-sm hover:bg-gray-100">
        Show all activity →
      </button>
    </div>
  );
}

