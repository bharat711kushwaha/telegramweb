import React from 'react';

interface TeamMember {
  name: string;
  role: string;
  expertise: string;
  experience: string;
  icon: string;
}

interface Technology {
  name: string;
  techs: string[];
  icon: string;
}

interface Achievement {
  number: string;
  label: string;
  icon: string;
}

interface Value {
  icon: string;
  title: string;
  desc: string;
}

interface AboutProps {
  onContactClick: () => void;
}

const About: React.FC<AboutProps> = ({ onContactClick }) => {
  const teamMembers: TeamMember[] = [
    {
      name: 'Rahul Sharma',
      role: 'Full Stack Developer',
      expertise: 'React, Node.js, Python',
      experience: '5+ Years',
      icon: '👨‍💻'
    },
    {
      name: 'Priya Patel',
      role: 'UI/UX Designer',
      expertise: 'Figma, Adobe Creative Suite',
      experience: '4+ Years',
      icon: '👩‍🎨'
    },
    {
      name: 'Amit Kumar',
      role: 'Mobile Developer',
      expertise: 'React Native, Flutter',
      experience: '6+ Years',
      icon: '📱'
    },
    {
      name: 'Neha Singh',
      role: 'Digital Marketing',
      expertise: 'SEO, Social Media, Ads',
      experience: '3+ Years',
      icon: '📊'
    }
  ];

  const technologies: Technology[] = [
    { name: 'Frontend', techs: ['React', 'Vue.js', 'Next.js', 'TypeScript'], icon: '💻' },
    { name: 'Backend', techs: ['Node.js', 'Django', 'Laravel', 'Express'], icon: '⚙️' },
    { name: 'Mobile', techs: ['React Native', 'Flutter', 'iOS', 'Android'], icon: '📱' },
    { name: 'Database', techs: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'], icon: '💾' },
    { name: 'Cloud', techs: ['AWS', 'Google Cloud', 'Azure', 'Digital Ocean'], icon: '☁️' },
    { name: 'Tools', techs: ['Git', 'Docker', 'Figma', 'Postman'], icon: '🛠️' }
  ];

  const achievements: Achievement[] = [
    { number: '500+', label: 'Projects Completed', icon: '🎯' },
    { number: '150+', label: 'Happy Clients', icon: '😊' },
    { number: '99%', label: 'Success Rate', icon: '✅' },
    { number: '24/7', label: 'Support Available', icon: '🛡️' }
  ];

  const values: Value[] = [
    { icon: '🎯', title: 'Quality First', desc: 'We never compromise on quality' },
    { icon: '⚡', title: 'Fast Delivery', desc: 'Meeting deadlines is our priority' },
    { icon: '🤝', title: 'Client Focus', desc: 'Your success is our success' },
    { icon: '🔒', title: 'Transparency', desc: 'Clear communication throughout' }
  ];

  return (
    <div className="animate-fadeIn">
      {/* Header Section */}
      <section className="text-center mb-6 animate-slideInUp">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">About TechSolutions 🏢</h2>
        <p className="text-gray-600">Your trusted partner in digital transformation</p>
      </section>

      {/* Company Story */}
      <section className="bg-white rounded-xl p-6 shadow-lg mb-6 animate-slideInUp" style={{animationDelay: '100ms'}}>
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="mr-2" role="img" aria-label="Story">📖</span>
          Our Story
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          Founded in 2019, TechSolutions has been at the forefront of digital innovation. We started as a small team of passionate developers and have grown into a full-service IT company.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Our mission is to help businesses succeed in the digital world by providing cutting-edge technology solutions that drive growth and efficiency.
        </p>
      </section>

      {/* Achievements */}
      <section className="mb-6">
        <div className="grid grid-cols-2 gap-4">
          {achievements.map((achievement, index) => (
            <div 
              key={achievement.label}
              className="bg-white rounded-xl p-4 text-center shadow-lg animate-slideInUp"
              style={{ animationDelay: `${(index + 2) * 100}ms` }}
            >
              <div className="text-3xl mb-2" role="img" aria-label={achievement.label}>
                {achievement.icon}
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-1">{achievement.number}</div>
              <div className="text-sm text-gray-600">{achievement.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="mb-6 animate-slideInUp" style={{animationDelay: '400ms'}}>
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="mr-2" role="img" aria-label="Team">👥</span>
          Our Expert Team
        </h3>
        <div className="space-y-4">
          {teamMembers.map((member, index) => (
            <div 
              key={member.name}
              className="bg-white rounded-xl p-4 shadow-lg animate-slideInUp"
              style={{ animationDelay: `${(index + 5) * 100}ms` }}
            >
              <div className="flex items-center space-x-4">
                <div className="text-4xl" role="img" aria-label={member.role}>
                  {member.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{member.name}</h4>
                  <p className="text-blue-600 text-sm font-medium">{member.role}</p>
                  <p className="text-gray-600 text-xs">{member.expertise}</p>
                </div>
                <div className="text-right">
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    {member.experience}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="mb-6 animate-slideInUp" style={{animationDelay: '600ms'}}>
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="mr-2" role="img" aria-label="Technologies">🚀</span>
          Technologies We Use
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {technologies.map((tech, index) => (
            <div 
              key={tech.name}
              className="bg-white rounded-xl p-4 shadow-lg animate-slideInUp"
              style={{ animationDelay: `${(index + 8) * 100}ms` }}
            >
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-2" role="img" aria-label={tech.name}>
                  {tech.icon}
                </span>
                <h4 className="font-bold text-gray-800">{tech.name}</h4>
              </div>
              <div className="flex flex-wrap gap-1">
                {tech.techs.map((t, tIndex) => (
                  <span 
                    key={tIndex}
                    className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-white rounded-xl p-6 shadow-lg mb-6 animate-slideInUp" style={{animationDelay: '800ms'}}>
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="mr-2" role="img" aria-label="Values">💎</span>
          Our Values
        </h3>
        <div className="space-y-3">
          {values.map((value) => (
            <div key={value.title} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50">
              <span className="text-2xl" role="img" aria-label="">
                {value.icon}
              </span>
              <div>
                <h4 className="font-semibold text-gray-800">{value.title}</h4>
                <p className="text-sm text-gray-600">{value.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="text-center animate-slideInUp" style={{animationDelay: '1000ms'}}>
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-2">Ready to Work Together?</h3>
          <p className="text-purple-100 mb-4">Let's turn your ideas into reality</p>
          <button 
            onClick={onContactClick}
            className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
            type="button"
          >
            Let's Talk Business 💼
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;