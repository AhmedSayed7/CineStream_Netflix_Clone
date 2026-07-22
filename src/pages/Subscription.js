import React, { useState } from 'react';
import { html } from '../jsx.js';
import { useAuth } from '../AuthContext.js';

export default function Subscription() {
  const { user, updateSubscription } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState(user?.subscription || 'free');
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async (plan) => {
    if (!user) {
      window.location.hash = '#/login';
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      updateSubscription(plan);
      setLoading(false);
      window.location.hash = '#/';
    }, 1000);
  };

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      features: [
        'Browse all movies',
        'Search functionality',
        'Basic movie details',
        'Limited cast info'
      ],
      restricted: [
        'Watch trailers',
        'Premium movie info',
        'Ad-free experience',
        '4K Ultra HD'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$14.99',
      features: [
        'Browse all movies',
        'Search functionality',
        'Full movie details',
        'Watch all trailers',
        'Ad-free experience',
        '4K Ultra HD + HDR',
        'Download to watch offline'
      ],
      restricted: []
    }
  ];

  return html`
    <div className="min-h-screen pt-24 md:pt-32 px-4 md:px-12 pb-20 bg-[#141414]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-black mb-4">Choose the plan that's right for you</h1>
          <p className="text-gray-400 text-lg">Watch all you want. Ad-free. Recommendations just for you. Change or cancel your plan anytime.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          ${plans.map(plan => html`
            <div 
              key=${plan.id}
              className="relative bg-gray-900/50 border-2 ${user?.subscription === plan.id ? 'border-red-600' : 'border-gray-800'} rounded-2xl p-8 flex flex-col transition-all hover:border-gray-600"
            >
              ${user?.subscription === plan.id && html`
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Current Plan
                </div>
              `}
              
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2">${plan.name}</h2>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">${plan.price}</span>
                  <span className="text-gray-500">/month</span>
                </div>
              </div>

              <div className="flex-1 space-y-4 mb-8">
                ${plan.features.map(feature => html`
                  <div key=${feature} className="flex items-start gap-3 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-300">${feature}</span>
                  </div>
                `)}
                ${plan.restricted.map(feature => html`
                  <div key=${feature} className="flex items-start gap-3 text-sm opacity-40">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-500 line-through">${feature}</span>
                  </div>
                `)}
              </div>

              <button 
                onClick=${() => handleUpgrade(plan.id)}
                disabled=${user?.subscription === plan.id || loading}
                className="w-full py-4 rounded-lg font-bold transition-all ${user?.subscription === plan.id ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-red-600 text-white hover:bg-red-700 active:scale-[0.98]'}"
              >
                ${loading ? 'Processing...' : user?.subscription === plan.id ? 'Current Plan' : `Upgrade to ${plan.name}`}
              </button>
            </div>
          `)}
        </div>

        <div className="mt-12 text-center text-gray-500 text-sm max-w-2xl mx-auto">
          <p>HD (720p), Full HD (1080p), Ultra HD (4K) and HDR availability subject to your internet service and device capabilities. Not all content is available in all resolutions. See our Terms of Use for more details.</p>
        </div>
      </div>
    </div>
  `;
}