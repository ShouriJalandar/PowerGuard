import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { defaultProfile } from '../../data/mockData';
import Swal from 'sweetalert2';
import { MdCameraAlt, MdLock, MdSave, MdRefresh } from 'react-icons/md';

const Profile = () => {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('pg_profile_data');
    return saved ? JSON.parse(saved) : { ...defaultProfile, name: currentUser?.name || defaultProfile.name, email: currentUser?.email || defaultProfile.email };
  });

  const [avatar, setAvatar] = useState(null);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    localStorage.setItem('pg_profile_data', JSON.stringify(profile));

    Swal.fire({
      icon: 'success',
      title: 'Profile Updated',
      text: 'Your personal information has been saved successfully.',
      confirmButtonText: 'Great',
      confirmButtonColor: '#22c55e',
      background: document.documentElement.classList.contains('dark') ? '#1E293B' : '#fff',
      color: document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a',
    });
  };

  const handleReset = () => {
    setProfile({
      ...defaultProfile,
      name: currentUser?.name || defaultProfile.name,
      email: currentUser?.email || defaultProfile.email,
    });
    setAvatar(null);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
          My Account Profile
        </h1>
        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
          Manage your contact credentials and meter assignments
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: Avatar Panel */}
        <div className="bg-white dark:bg-darkcard rounded-2xl p-6 border border-gray-100 dark:border-darkborder shadow-sm flex flex-col items-center justify-center transition-colors duration-300">
          <div className="relative group">
            {avatar ? (
              <img src={avatar} alt="Avatar Preview" className="w-28 h-28 rounded-full object-cover border-4 border-primary-500/25 shadow-md" />
            ) : (
              <div className="w-28 h-28 rounded-full bg-gradient-primary flex items-center justify-center text-white text-4xl font-black shadow-md">
                {profile.name.charAt(0).toUpperCase()}
              </div>
            )}
            <label className="absolute bottom-1 right-1 bg-primary-600 text-white p-2 rounded-full cursor-pointer hover:bg-primary-700 shadow-lg hover:scale-105 transition-all">
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
              <MdCameraAlt size={16} />
            </label>
          </div>

          <h3 className="font-black text-base text-gray-900 dark:text-white mt-4">{profile.name}</h3>
          <span className="text-[10px] bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 px-2.5 py-0.5 rounded-full font-bold border border-primary-100 dark:border-primary-900/30 mt-1">
            Consumer ID: {profile.consumerId}
          </span>

          {/* User Meta List */}
          <div className="w-full mt-6 space-y-3 pt-6 border-t border-gray-100 dark:border-darkborder/50 text-[10px] font-bold text-gray-500">
            <div className="flex justify-between">
              <span className="text-gray-400">Account Status</span>
              <span className="text-success">Active</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Meter Status</span>
              <span className="text-success">Online</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Hardware Node</span>
              <span className="text-gray-700 dark:text-gray-300 font-mono">{profile.meterNumber}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Fields Form */}
        <div className="lg:col-span-2 bg-white dark:bg-darkcard rounded-2xl p-6 border border-gray-100 dark:border-darkborder shadow-sm transition-colors duration-300">
          <h3 className="font-black text-sm text-gray-800 dark:text-white uppercase tracking-tight mb-6 pb-2 border-b border-gray-50 dark:border-darkborder/50">
            Profile Details
          </h3>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full border border-gray-200 dark:border-darkborder rounded-xl px-3 py-2 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white focus:outline-none focus:border-primary-500"
                />
              </div>

              {/* Email (Read Only) */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    readOnly
                    value={profile.email}
                    className="w-full border border-gray-200 dark:border-darkborder rounded-xl pl-3 pr-8 py-2 text-xs font-semibold bg-gray-100/50 dark:bg-darkbg/50 text-gray-400 cursor-not-allowed focus:outline-none"
                  />
                  <MdLock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full border border-gray-200 dark:border-darkborder rounded-xl px-3 py-2 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white focus:outline-none focus:border-primary-500"
                />
              </div>

              {/* Meter ID (Read Only) */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Meter Serial Number</label>
                <div className="relative">
                  <input
                    type="text"
                    readOnly
                    value={profile.meterNumber}
                    className="w-full border border-gray-200 dark:border-darkborder rounded-xl pl-3 pr-8 py-2 text-xs font-semibold bg-gray-100/50 dark:bg-darkbg/50 text-gray-400 cursor-not-allowed focus:outline-none"
                  />
                  <MdLock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Billing Address</label>
              <textarea
                rows="3"
                value={profile.address}
                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                className="w-full border border-gray-200 dark:border-darkborder rounded-xl px-3 py-2 text-xs font-semibold bg-gray-50 dark:bg-darkbg text-gray-800 dark:text-white focus:outline-none focus:border-primary-500"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-darkborder/50">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 border border-gray-200 dark:border-darkborder rounded-xl text-xs font-bold text-gray-500 hover:text-gray-700 flex items-center gap-1.5 transition-colors cursor-pointer bg-white dark:bg-darkcard"
              >
                <MdRefresh size={16} />
                Reset
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-primary-500/20"
              >
                <MdSave size={16} />
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
