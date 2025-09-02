import React from 'react';
import { BookOpen, Twitter, Youtube, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    Courses: [
      'Beginner Course',
      'Intermediate Trading',
      'Pro Certification',
      'AI Quiz System'
    ],
    Resources: [
      'Market Data',
      'Tax Calculator',
      'Learning Blog',
      'Free Guides'
    ],
    Community: [
      'Discord Server',
      'Telegram Channel',
      'Success Stories',
      'Mentorship'
    ],
    Legal: [
      'Privacy Policy',
      'Terms of Service',
      'Disclaimer',
      'Contact Us'
    ]
  };

  const socialLinks = [
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Mail, label: 'Email', href: '#' }
  ];

  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <BookOpen className="h-8 w-8 text-white" />
              <span className="text-xl font-bold">SemiCrypto</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              India's Gen-Z powered crypto education platform. Learn, trade, and grow with confidence in the digital economy.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="bg-white/10 hover:bg-white/20 rounded-full p-3 transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    <IconComponent className="h-5 w-5 text-white" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                Created by <span className="text-white font-semibold">Timon Hazra</span> – SemiCrypto.in
              </p>
              <p className="text-gray-500 text-xs mt-1">
                © 2025 SemiCrypto. All rights reserved.
              </p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-red-400 text-sm font-semibold">
                ⚠ Educational Purpose Only. Not Financial Advice.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Please invest responsibly and consult financial advisors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;