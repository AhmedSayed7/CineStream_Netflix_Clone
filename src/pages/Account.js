import React, { useState } from 'react';
import { html } from '../jsx.js';
import { useAuth } from '../AuthContext.js';

export default function Account() {
  const { user, logout, updateSubscription } = useAuth();
  const [profileName, setProfileName] = useState(user?.name || '');
  const [autoplayNext, setAutoplayNext] = useState(JSON.parse(localStorage.getItem('cineStream_autoplayNext') || 'true'));
  const [autoplayPreviews, setAutoplayPreviews] = useState(JSON.parse(localStorage.getItem('cineStream_autoplayPreviews') || 'true'));
  const [maturity, setMaturity] = useState(localStorage.getItem('cineStream_maturity') || 'All');
  const [message, setMessage] = useState('');

  if (!user) {
    window.location.hash = '#/login';
    return null;
  }

  const persistSetting = (key, value) => {
    try {
      localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    } catch (e) {
      console.error('Failed to persist setting', e);
    }
  };

  const handleSaveProfile = () => {
    setMessage('');
    try {
      const users = JSON.parse(localStorage.getItem('cineStream_users') || '[]');
      const idx = users.findIndex(u => u.id === user.id);
      if (idx !== -1) {
        users[idx].name = profileName;
        localStorage.setItem('cineStream_users', JSON.stringify(users));
      }
      const updatedUser = { ...user, name: profileName };
      localStorage.setItem('cineStream_user', JSON.stringify(updatedUser));
      setMessage('Profile updated.');
      // Soft refresh header initials/name
      window.dispatchEvent(new Event('hashchange'));
    } catch (e) {
      console.error('Failed to update profile', e);
      setMessage('Could not update profile. Please try again.');
    }
  };

  const handleChangePlan = (plan) => {
    try {
      updateSubscription(plan);
      setMessage('Plan updated.');
    } catch (e) {
      console.error('Failed to update plan', e);
      setMessage('Could not update plan.');
    }
  };

  return html`
    <div className="min-h-screen pt-24 md:pt-32 px-4 md:px-12 pb-20 bg-[#141414]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-white">Account</h1>
            <p className="text-gray-400 mt-2">Manage your membership, profile, and playback settings.</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="#/subscription" className="bg-white/10 hover:bg-white/15 border border-white/10 text-white px-4 py-2 rounded-md font-bold text-sm">View plans</a>
            <button onClick=${logout} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-bold text-sm">Sign out</button>
          </div>
        </div>

        ${message && html`<div className="mb-6 text-sm text-gray-200 bg-white/5 border border-white/10 rounded-lg px-4 py-3">${message}</div>`}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 bg-gradient-to-b from-white/5 to-white/[0.03] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-6 md:p-8 border-b border-white/10">
              <h2 className="text-lg font-extrabold">Profile</h2>
              <p className="text-sm text-gray-400 mt-1">Update your display name and membership email.</p>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Display name</label>
                  <input
                    value=${profileName}
                    onChange=${(e) => setProfileName(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 ring-white/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email</label>
                  <div className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-gray-300">${user.email}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button onClick=${handleSaveProfile} className="bg-white text-black px-5 py-2.5 rounded-md font-extrabold hover:bg-white/85">Save profile</button>
                <a href="#/mylist" className="bg-white/10 hover:bg-white/15 border border-white/10 text-white px-5 py-2.5 rounded-md font-bold">My List</a>
              </div>

              <div className="pt-2">
                <h3 className="text-sm font-extrabold text-white mb-3">Playback settings</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between gap-4 bg-black/30 border border-white/10 rounded-xl px-4 py-3">
                    <div>
                      <p className="font-bold">Autoplay next episode</p>
                      <p className="text-xs text-gray-400">Automatically play the next episode in a series.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked=${autoplayNext}
                      onChange=${(e) => {
                        setAutoplayNext(e.target.checked);
                        persistSetting('cineStream_autoplayNext', e.target.checked);
                      }}
                      className="w-5 h-5 accent-red-600"
                    />
                  </label>

                  <label className="flex items-center justify-between gap-4 bg-black/30 border border-white/10 rounded-xl px-4 py-3">
                    <div>
                      <p className="font-bold">Autoplay previews</p>
                      <p className="text-xs text-gray-400">Play previews while browsing on supported devices.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked=${autoplayPreviews}
                      onChange=${(e) => {
                        setAutoplayPreviews(e.target.checked);
                        persistSetting('cineStream_autoplayPreviews', e.target.checked);
                      }}
                      className="w-5 h-5 accent-red-600"
                    />
                  </label>

                  <div className="bg-black/30 border border-white/10 rounded-xl px-4 py-3">
                    <label className="block font-bold mb-2">Maturity rating</label>
                    <select
                      value=${maturity}
                      onChange=${(e) => {
                        setMaturity(e.target.value);
                        persistSetting('cineStream_maturity', e.target.value);
                      }}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 ring-white/20"
                    >
                      <option value="All">All</option>
                      <option value="Teen">Teen</option>
                      <option value="Adult">Adult</option>
                    </select>
                    <p className="text-xs text-gray-500 mt-2">This is a demo setting and does not filter content yet.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside className="bg-gradient-to-b from-white/5 to-white/[0.03] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-white/10">
              <h2 className="text-lg font-extrabold">Membership</h2>
              <p className="text-sm text-gray-400 mt-1">Your current plan and billing options.</p>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Current plan</p>
                  <p className="text-white font-extrabold uppercase">${user.subscription}</p>
                </div>
                <a href="#/subscription" className="text-sm font-bold text-red-500 hover:text-red-400">Change</a>
              </div>

              <div className="bg-black/30 border border-white/10 rounded-xl p-4">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Quick switch</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick=${() => handleChangePlan('free')}
                    className="px-3 py-2 rounded-lg text-sm font-bold border border-white/10 hover:bg-white/10 ${user.subscription === 'free' ? 'bg-white/10' : 'bg-black/20'}"
                  >
                    Free
                  </button>
                  <button
                    onClick=${() => handleChangePlan('premium')}
                    className="px-3 py-2 rounded-lg text-sm font-bold border border-white/10 hover:bg-white/10 ${user.subscription === 'premium' ? 'bg-white/10' : 'bg-black/20'}"
                  >
                    Premium
                  </button>
                </div>
              </div>

              <div className="text-xs text-gray-500 leading-relaxed">
                <p className="font-bold text-gray-400 mb-1">Billing</p>
                <p>This is a demo app. No real payments are processed.</p>
              </div>

              <div className="pt-2">
                <button
                  onClick=${() => window.history.back()}
                  className="w-full bg-white text-black py-3 rounded-md font-extrabold hover:bg-white/85"
                >
                  Done
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  `;
}
