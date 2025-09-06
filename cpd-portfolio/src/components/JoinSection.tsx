import { FaDiscord, FaClipboardCheck, FaUserShield } from 'react-icons/fa';

export default function JoinSection() {
  const requirements = [
    'Must be 13+ years old',
    'Must have a working microphone',
    'Must be able to follow instructions',
    'No bans from previous law enforcement groups',
    'Must be active in the community'
  ];

  const steps = [
    {
      icon: <FaDiscord className="text-2xl text-accent" />,
      title: 'Join Discord',
      description: 'Join our Discord server to start your application process.'
    },
    {
      icon: <FaClipboardCheck className="text-2xl text-accent" />,
      title: 'Complete Application',
      description: 'Fill out the application form in our #applications channel.'
    },
    {
      icon: <FaUserShield className="text-2xl text-accent" />,
      title: 'Interview & Training',
      description: 'Pass an interview and complete basic training.'
    }
  ];

  return (
    <section id="join" className="py-20 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Join The Force</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Become a part of the California Police Department and serve your community with honor and integrity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-primary p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-white mb-6">Requirements</h3>
            <ul className="space-y-4">
              {requirements.map((requirement, index) => (
                <li key={index} className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 text-accent mr-3 mt-0.5">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-slate-300">{requirement}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <div className="bg-primary p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-white mb-6">How to Join</h3>
              <div className="space-y-6">
                {steps.map((step, index) => (
                  <div key={index} className="flex">
                    <div className="flex-shrink-0 bg-primary-light rounded-full w-12 h-12 flex items-center justify-center mr-4">
                      {step.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white">{step.title}</h4>
                      <p className="text-slate-300">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <a
                href="https://discord.gg/HMtrfeacQR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-primary-dark bg-accent hover:bg-accent-dark transition-colors"
              >
                <FaDiscord className="mr-3 text-xl" /> Join Our Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
