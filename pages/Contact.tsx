import React from 'react';
import { Reveal, Button } from '../components/UI';
import { Icons } from '../components/Icons';

export const Contact = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-obsidian min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          <Reveal>
            <div>
              <h1 className="text-5xl md:text-7xl font-serif text-white font-thin mb-12">GET IN<br/>TOUCH</h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-12">
                We are currently accepting new projects for 2024. Whether you have a specific site in mind or are just beginning your journey, we would be honored to listen.
              </p>
              
              <div className="space-y-8">
                <div>
                   <h4 className="text-gold text-xs font-bold tracking-[0.2em] mb-4 uppercase">Berlin Studio</h4>
                   <p className="text-white text-xl font-serif">Friedrichstraße 123</p>
                   <p className="text-gray-500">10117 Berlin, Germany</p>
                </div>
                <div>
                   <h4 className="text-gold text-xs font-bold tracking-[0.2em] mb-4 uppercase">Direct Contact</h4>
                   <p className="text-white text-xl font-serif hover:text-gold transition-colors cursor-pointer">hello@aesthete.com</p>
                   <p className="text-gray-500">+49 176 1234 5678</p>
                </div>
                
                <div className="flex gap-6 pt-8">
                  <Icons.Instagram className="text-white hover:text-gold cursor-pointer transition-colors" />
                  <Icons.Linkedin className="text-white hover:text-gold cursor-pointer transition-colors" />
                  <Icons.Twitter className="text-white hover:text-gold cursor-pointer transition-colors" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <form className="space-y-8 bg-charcoal/20 p-8 md:p-12 border border-stone">
              <div className="space-y-2">
                <label className="text-xs text-gold uppercase tracking-widest">Name</label>
                <input type="text" className="w-full bg-transparent border-b border-gray-700 text-white pb-2 focus:border-gold focus:outline-none transition-colors" placeholder="John Doe" />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs text-gold uppercase tracking-widest">Email</label>
                <input type="email" className="w-full bg-transparent border-b border-gray-700 text-white pb-2 focus:border-gold focus:outline-none transition-colors" placeholder="john@example.com" />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs text-gold uppercase tracking-widest">Project Type</label>
                <select className="w-full bg-transparent border-b border-gray-700 text-white pb-2 focus:border-gold focus:outline-none transition-colors appearance-none">
                  <option className="bg-obsidian">Residential</option>
                  <option className="bg-obsidian">Commercial</option>
                  <option className="bg-obsidian">Interior</option>
                  <option className="bg-obsidian">Other</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs text-gold uppercase tracking-widest">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-gray-700 text-white pb-2 focus:border-gold focus:outline-none transition-colors resize-none" placeholder="Tell us about your vision..."></textarea>
              </div>
              
              <Button variant="primary" className="w-full justify-center mt-8">Send Inquiry</Button>
            </form>
          </Reveal>
        </div>

      </div>
    </div>
  );
};