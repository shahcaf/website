import { FaCrown, FaShieldAlt, FaStar } from 'react-icons/fa';

const leadership = [
  {
    name: 'Chief of Police',
    members: [
      { name: 'John Doe', rank: 'Chief of Police', avatar: '/avatars/chief.jpg' },
    ],
    icon: <FaCrown className="text-yellow-400 text-2xl" />
  },
  {
    name: 'Assistant Chief',
    members: [
      { name: 'Jane Smith', rank: 'Assistant Chief', avatar: '/avatars/assistant-chief.jpg' },
    ],
    icon: <FaShieldAlt className="text-blue-400 text-2xl" />
  },
  {
    name: 'Deputy Chiefs',
    members: [
      { name: 'Robert Johnson', rank: 'Deputy Chief', avatar: '/avatars/deputy1.jpg' },
      { name: 'Emily Davis', rank: 'Deputy Chief', avatar: '/avatars/deputy2.jpg' },
    ],
    icon: <FaStar className="text-purple-400 text-2xl" />
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-white">
          Our Leadership
        </h2>
        
        <div className="space-y-16">
          {leadership.map((group, index) => (
            <div key={index} className="mb-12">
              <div className="flex items-center justify-center mb-8">
                <div className="mr-3">{group.icon}</div>
                <h3 className="text-2xl font-semibold text-white">{group.name}</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {group.members.map((member, idx) => (
                  <div 
                    key={idx} 
                    className="bg-primary-light p-6 rounded-lg hover:shadow-lg hover:shadow-accent/10 transition-all transform hover:-translate-y-1"
                  >
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-slate-700 overflow-hidden">
                        {/* Placeholder for avatar */}
                        <div className="w-full h-full flex items-center justify-center text-4xl text-slate-400">
                          {member.name.charAt(0)}
                        </div>
                      </div>
                      <h4 className="text-xl font-semibold text-white">{member.name}</h4>
                      <p className="text-accent font-medium">{member.rank}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
