import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';
import { GlassCard } from './GlassCard';
import { Send, Mail, MapPin } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert('Thank you for your message! This is a demo form.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        
        {/* Contact Info */}
        <div className="space-y-8">
            <div>
                <h2 className="text-4xl font-bold text-white mb-4">Let's Connect</h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                    I'm currently looking for new opportunities in software development. 
                    Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>
            </div>

            <div className="space-y-4">
                <GlassCard className="p-4 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="bg-blue-500/20 p-3 rounded-full text-blue-400">
                        <Mail size={20} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Email</p>
                        <p className="text-white font-medium">bhadauriarajeebsingh@gmail.com</p>
                    </div>
                </GlassCard>

                <GlassCard className="p-4 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-pointer">
                     <div className="bg-purple-500/20 p-3 rounded-full text-purple-400">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Location</p>
                        <p className="text-white font-medium">India</p>
                    </div>
                </GlassCard>
            </div>

            <div className="flex gap-4">
                {SOCIAL_LINKS.map((link) => (
                    <a 
                        key={link.platform} 
                        href={link.url}
                        className="bg-white/5 border border-white/10 p-4 rounded-full text-gray-400 hover:text-white hover:bg-white/20 hover:scale-110 transition-all shadow-lg"
                        aria-label={link.platform}
                    >
                        <link.icon size={20} />
                    </a>
                ))}
            </div>
        </div>

        {/* Contact Form */}
        <GlassCard className="p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Send Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                    <input 
                        type="text" 
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="John Doe"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                    <input 
                        type="email" 
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="john@example.com"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                    <textarea 
                        id="message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                        placeholder="Your message here..."
                        required
                    ></textarea>
                </div>
                <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transform hover:-translate-y-1 transition-all flex justify-center items-center gap-2"
                >
                    Send Message
                    <Send size={16} />
                </button>
            </form>
        </GlassCard>

      </div>
    </div>
  );
};