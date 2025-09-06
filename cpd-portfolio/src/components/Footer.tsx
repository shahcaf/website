import Link from 'next/link';
import { FaDiscord, faRoblox, FaCopyright } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-primary-dark border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">California Police Department</h3>
            <p className="text-slate-400 mb-4">
              Serving and protecting the Roblox community with honor and integrity since 2023.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://discord.gg/HMtrfeacQR"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Discord"
              >
                <FaDiscord className="h-6 w-6" />
              </a>
              <a
                href="https://www.roblox.com/communities/9587350/Tower-Defense-Pr0s#!/about"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Roblox Group"
              >
                <FaRoblox className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#home" className="text-slate-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#leadership" className="text-slate-400 hover:text-white transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="#join" className="text-slate-400 hover:text-white transition-colors">
                  Join Us
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-400 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-slate-400 hover:text-white transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center text-slate-400 text-sm mb-4 md:mb-0">
            <FaCopyright className="mr-1" />
            <span>{currentYear} California Police Department. All rights reserved.</span>
          </div>
          <div className="text-slate-400 text-sm">
            Not affiliated with Roblox Corporation or any real law enforcement agency.
          </div>
        </div>
      </div>
    </footer>
  );
}
