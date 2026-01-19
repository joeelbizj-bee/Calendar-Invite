
import React, { useState } from 'react';
import { Eye, Target, Sparkles, MessageSquare, AlertTriangle, CheckCircle } from 'lucide-react';

const AdvertReviewer: React.FC = () => {
  const [feedback, setFeedback] = useState('');
  
  const advertDetails = {
    title: "EcoBoost Energy Drink Launch",
    description: "Proposed advert for social media platforms focusing on sustainable energy and natural ingredients.",
    audience: "Active professionals, 25-40, environment-conscious",
    keyMessage: "Power your day, naturally."
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Advert Visual Mockup */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Advert Creative</h3>
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-bold">Draft v1.4</span>
          </div>
          <div className="aspect-[4/5] bg-gradient-to-br from-emerald-500 via-teal-600 to-indigo-700 rounded-3xl relative overflow-hidden shadow-2xl group">
             <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
             <img 
              src="https://picsum.photos/seed/ads/800/1000" 
              alt="Advert creative" 
              className="w-full h-full object-cover mix-blend-overlay"
             />
             <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                  <h1 className="text-4xl font-black mb-2 leading-tight tracking-tight uppercase">Naturally Unstoppable</h1>
                  <p className="text-sm text-white/80 font-medium">EcoBoost: The first 100% organic energy boost designed for the modern trailblazer.</p>
                  <button className="mt-6 px-8 py-3 bg-white text-emerald-900 font-bold rounded-xl text-sm tracking-wide uppercase">Shop Now</button>
                </div>
             </div>
          </div>
        </div>

        {/* Review Panel */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Target size={20} className="text-indigo-500" />
              Strategic Overview
            </h3>
            <div className="space-y-4">
              <div className="flex gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg h-fit"><Eye size={16} /></div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Visual Impact</p>
                  <p className="text-sm text-gray-700 font-medium">Strong focal point, palette aligns with eco-friendly values.</p>
                </div>
              </div>
              <div className="flex gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg h-fit"><MessageSquare size={16} /></div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Copywriting</p>
                  <p className="text-sm text-gray-700 font-medium">Direct and punchy. "Naturally Unstoppable" resonates well.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
             <h3 className="text-lg font-bold text-gray-900">Your Review Feedback</h3>
             <textarea 
                className="w-full h-40 p-5 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all"
                placeholder="Analyze the advert's effectiveness, alignment with brand values, and potential for conversions..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
             />
             
             <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-3 border border-red-200 text-red-600 font-bold rounded-xl text-sm hover:bg-red-50 transition-all">
                  <AlertTriangle size={16} />
                  Reject Creative
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-green-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-green-600/20 hover:bg-green-700 transition-all">
                  <CheckCircle size={16} />
                  Approve for Launch
                </button>
             </div>
          </div>

          <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-xl">
             <p className="text-xs text-yellow-800 flex items-start gap-2">
               <Sparkles size={14} className="mt-0.5 shrink-0" />
               <span>Tip: Ensure the advert complies with local food and beverage advertising standards regarding health claims.</span>
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvertReviewer;
