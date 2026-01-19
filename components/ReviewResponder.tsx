
import React, { useState } from 'react';
import { Star, Send, RotateCcw, Sparkles, MessageCircle, User } from 'lucide-react';
import { getReviewResponseSuggestion } from '../services/geminiService';

const ReviewResponder: React.FC = () => {
  const [review] = useState({
    author: "Alex Thompson",
    rating: 2,
    date: "2 days ago",
    comment: "The service was quite slow during my last visit. I ordered a latte and it took almost 20 minutes to arrive. The staff seemed overwhelmed despite not having many customers. Hope it improves."
  });

  const [response, setResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAISuggest = async () => {
    setIsGenerating(true);
    const suggestion = await getReviewResponseSuggestion(review.comment);
    setResponse(suggestion);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <section className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-gray-50 p-4 border-b border-gray-100 flex items-center gap-2">
          <MessageCircle size={18} className="text-gray-400" />
          <h2 className="font-semibold text-gray-700">Customer Review</h2>
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                {review.author.charAt(0)}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{review.author}</h4>
                <div className="flex text-yellow-400 mt-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i >= review.rating ? "text-gray-200" : ""} />
                  ))}
                </div>
              </div>
            </div>
            <span className="text-xs text-gray-400 font-medium">{review.date}</span>
          </div>
          
          <p className="text-gray-600 bg-gray-50 p-4 rounded-xl border border-gray-100 italic leading-relaxed">
            "{review.comment}"
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <User size={20} className="text-blue-500" />
            Your Response
          </h3>
          <button 
            onClick={handleAISuggest}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-200 transition-all disabled:opacity-50 active:scale-95"
          >
            {isGenerating ? (
              <RotateCcw className="animate-spin" size={16} />
            ) : (
              <Sparkles size={16} />
            )}
            {isGenerating ? 'Generating...' : 'AI Suggestions'}
          </button>
        </div>

        <div className="relative">
          <textarea
            className="w-full h-48 p-5 bg-white border border-gray-200 rounded-2xl shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all text-gray-700 leading-relaxed resize-none"
            placeholder="Write your professional response here..."
            value={response}
            onChange={(e) => setResponse(e.target.value)}
          />
          <div className="absolute bottom-4 right-4 text-xs text-gray-400">
            {response.length} characters
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button 
            onClick={() => setResponse('')}
            className="px-6 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-all"
          >
            Discard
          </button>
          <button className="flex items-center gap-2 px-8 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-600/20 transition-all active:scale-95">
            <Send size={16} />
            Post Response
          </button>
        </div>
      </section>
    </div>
  );
};

export default ReviewResponder;
