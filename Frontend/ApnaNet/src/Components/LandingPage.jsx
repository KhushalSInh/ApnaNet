import React from 'react';
import { Link } from 'react-router-dom';
import {
     ChatBubbleLeftIcon,
     ShieldCheckIcon,
     Squares2X2Icon,
     EnvelopeIcon,
     LinkIcon,
     UserIcon,
     PhoneIcon,
     CheckBadgeIcon
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleSolid } from '@heroicons/react/24/solid';

const LandingPage = () => {
     // Feature data for better maintainability
     const features = [
          {
               icon: ChatBubbleLeftIcon,
               title: 'Real-time chat',
               description: 'Message instantly without delays. Our low-latency architecture ensures your words reach their destination in milliseconds.'
          },
          {
               icon: ShieldCheckIcon,
               title: 'Secure login',
               description: 'Your data is protected with industry-standard encryption and multi-factor authentication for maximum privacy.'
          },
          {
               icon: Squares2X2Icon,
               title: 'Simple UI',
               description: 'An intuitive design that anyone can use. No steep learning curve, just open the app and start talking.'
          }
     ];

     // Footer navigation links
     const footerLinks = [
          { name: 'Privacy Policy', path: '/privacy' },
          { name: 'Contact Us', path: '/contact' },
          { name: 'Terms of Service', path: '/terms' },
          { name: 'Help Center', path: '/help' }
     ];

     // Social media links
     const socialLinks = [
          { icon: EnvelopeIcon, name: 'Email', href: 'mailto:info@apnachat.com' },
          { icon: LinkIcon, name: 'LinkedIn', href: 'https://linkedin.com/company/apnachat' }
     ];

     return (
          <div className="font-display bg-[#f6f6f8] dark:bg-[#121121] text-slate-900 dark:text-slate-100 antialiased min-h-screen">
               {/* Header */}
               <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-[#f6f6f8]/80 dark:bg-[#121121]/80 backdrop-blur-md">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
                         <Link to="/" className="flex items-center gap-2 text-[#5048e5] hover:opacity-80 transition-opacity">
                              <ChatBubbleLeftIcon className="w-8 h-8" />
                              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                                   ApnaChat
                              </h2>
                         </Link>

                         <div className="flex items-center gap-3 sm:gap-4">
                              <Link
                                   to="/login"
                                   className="hidden sm:inline-block text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-[#5048e5] dark:hover:text-[#5048e5] transition-colors px-3 py-2"
                              >
                                   Login
                              </Link>
                              <Link
                                   to="/register"
                                   className="rounded-lg bg-[#5048e5] px-4 sm:px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#5048e5]/20 hover:bg-[#5048e5]/90 transition-all hover:scale-105 active:scale-95"
                              >
                                   Register
                              </Link>
                         </div>
                    </div>
               </header>

               <main className="flex-1">
                    {/* Hero Section */}
                    <section className="relative px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
                         <div className="mx-auto max-w-7xl">
                              <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
                                   {/* Left Column - Text Content */}
                                   <div className="flex flex-col gap-6 sm:gap-8">
                                        <div className="space-y-4">
                                             <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1] tracking-tight text-slate-900 dark:text-slate-100">
                                                  Simple Real-Time{' '}
                                                  <span className="text-[#5048e5] block sm:inline">Chat Application</span>
                                             </h1>
                                             <p className="max-w-xl text-base sm:text-lg lg:text-xl leading-relaxed text-slate-600 dark:text-slate-400">
                                                  Connect with friends and family instantly with our secure
                                                  and fast messaging platform. Experience communication without
                                                  boundaries.
                                             </p>
                                        </div>

                                        {/* CTA Buttons */}
                                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                                             <Link
                                                  to="/register"
                                                  className="inline-flex items-center justify-center rounded-xl bg-[#5048e5] px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-bold text-white shadow-xl shadow-[#5048e5]/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
                                             >
                                                  Get Started
                                             </Link>
                                             <button
                                                  onClick={() => {
                                                       // Scroll to features section or open demo modal
                                                       document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                                                  }}
                                                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                                             >
                                                  View Demo
                                             </button>
                                        </div>

                                        {/* User Stats */}
                                        <div className="flex items-center gap-4 text-sm text-slate-500">
                                             <div className="flex -space-x-2">
                                                  {[1, 2, 3].map((i) => (
                                                       <div
                                                            key={i}
                                                            className="h-8 w-8 rounded-full border-2 border-[#f6f6f8] dark:border-[#121121] bg-gradient-to-br from-slate-300 to-slate-400"
                                                       />
                                                  ))}
                                             </div>
                                             <span className="font-medium">Joined by 10k+ active users</span>
                                        </div>
                                   </div>

                                   {/* Right Column - Image */}
                                   <div className="relative">
                                        <div className="aspect-square w-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#5048e5]/20 to-[#5048e5]/5 p-4 shadow-2xl">
                                             <div
                                                  className="h-full w-full rounded-2xl bg-slate-200 dark:bg-slate-800 bg-cover bg-center"
                                                  style={{
                                                       backgroundImage:
                                                            "url('https://images.unsplash.com/photo-1611606063065-ee7946f0787a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80')"
                                                  }}
                                                  role="img"
                                                  aria-label="Chat application interface preview"
                                             />
                                        </div>

                                        {/* Floating Badge */}
                                        <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white dark:bg-slate-800 p-4 shadow-xl border border-slate-100 dark:border-slate-700 hidden md:block">
                                             <div className="flex items-center gap-3">
                                                  <CheckCircleSolid className="w-6 h-6 text-green-500" />
                                                  <span className="font-bold text-slate-900 dark:text-slate-100">Encryption Active</span>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </section>

                    {/* Features Section */}
                    <section id="features" className="bg-white dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-32">
                         <div className="mx-auto max-w-7xl">
                              {/* Section Header */}
                              <div className="mb-12 sm:mb-16 text-center max-w-3xl mx-auto">
                                   <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                                        Everything you need to stay connected
                                   </h2>
                                   <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
                                        ApnaChat combines simplicity with powerful features to give you
                                        the best messaging experience.
                                   </p>
                              </div>

                              {/* Features Grid */}
                              <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
                                   {features.map((feature, index) => {
                                        const Icon = feature.icon;
                                        return (
                                             <div
                                                  key={index}
                                                  className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#f6f6f8] dark:bg-[#121121] p-6 sm:p-8 transition-all hover:border-[#5048e5]/50 hover:shadow-xl hover:shadow-[#5048e5]/5 hover:-translate-y-1"
                                             >
                                                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#5048e5]/10 text-[#5048e5] transition-all group-hover:bg-[#5048e5] group-hover:text-white group-hover:scale-110">
                                                       <Icon className="w-6 h-6" />
                                                  </div>
                                                  <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-slate-100">
                                                       {feature.title}
                                                  </h3>
                                                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                                       {feature.description}
                                                  </p>
                                             </div>
                                        );
                                   })}
                              </div>
                         </div>
                    </section>

                    {/* CTA Section */}
                    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-32">
                         <div className="mx-auto max-w-4xl">
                              <div className="overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#5048e5] to-[#6d64ff] px-6 sm:px-8 lg:px-16 py-12 sm:py-16 text-center text-white shadow-2xl shadow-[#5048e5]/30">
                                   <h2 className="mb-4 sm:mb-6 text-3xl sm:text-4xl lg:text-5xl font-black">
                                        Ready to start chatting?
                                   </h2>
                                   <p className="mb-8 sm:mb-10 text-base sm:text-lg text-white/90 max-w-2xl mx-auto">
                                        Join thousands of users who have already switched to ApnaChat for
                                        their daily communication needs.
                                   </p>
                                   <Link
                                        to="/register"
                                        className="inline-flex items-center justify-center rounded-full bg-white px-8 sm:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold text-[#5048e5] shadow-lg hover:bg-slate-50 transition-all hover:scale-105 active:scale-95"
                                   >
                                        Create Free Account
                                        <span className="ml-2" aria-hidden="true">→</span>
                                   </Link>
                              </div>
                         </div>
                    </section>
               </main>

               {/* Footer */}
               <footer className="border-t border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
                    <div className="mx-auto max-w-7xl">
                         {/* Main Footer */}
                         <div className="flex flex-col items-center justify-between gap-6 sm:gap-8 md:flex-row">
                              {/* Logo */}
                              <Link to="/" className="flex items-center gap-2 text-[#5048e5] opacity-80 hover:opacity-100 transition-opacity">
                                   <ChatBubbleLeftIcon className="w-6 h-6" />
                                   <span className="font-bold text-slate-900 dark:text-slate-100">
                                        ApnaChat
                                   </span>
                              </Link>

                              {/* Navigation Links */}
                              <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8">
                                   {footerLinks.map((link) => (
                                        <Link
                                             key={link.name}
                                             to={link.path}
                                             className="text-xs sm:text-sm font-medium text-slate-500 hover:text-[#5048e5] dark:hover:text-[#5048e5] transition-colors"
                                        >
                                             {link.name}
                                        </Link>
                                   ))}
                              </nav>
                         </div>

                         {/* Bottom Footer */}
                         <div className="mt-8 sm:mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-6 sm:pt-8 md:flex-row">
                              <p className="text-xs sm:text-sm text-slate-400">
                                   © {new Date().getFullYear()} ApnaChat. All rights reserved.
                              </p>

                              {/* Social Links */}
                              <div className="flex gap-4 sm:gap-6">
                                   {socialLinks.map((social) => {
                                        const Icon = social.icon;
                                        return (
                                             <a
                                                  key={social.name}
                                                  href={social.href}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="text-slate-400 hover:text-[#5048e5] transition-colors"
                                                  aria-label={social.name}
                                             >
                                                  <Icon className="w-5 h-5" />
                                             </a>
                                        );
                                   })}
                              </div>
                         </div>
                    </div>
               </footer>
          </div>
     );
};

export default LandingPage;