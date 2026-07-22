import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SALON_INFO, SERVICES } from '../data/salonData';
import { User, Phone, Mail, MapPin, Calendar, Clock, Award, ShieldCheck, Heart, FileText, Settings, LogOut, Sparkles, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';

export default function AccountPage({ user, onLogout, lang }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('appointments');
  const [userInfo, setUserInfo] = useState(user || {
    name: 'Majed Ahmed',
    phone: '01754795556',
    email: 'mdmajedmed20011@gmail.com',
    address: 'Agrabad, Chattogram',
    membership: 'VIP Gold Member',
    points: 450,
    joinedDate: 'July 2026'
  });

  const [editName, setEditName] = useState(userInfo.name);
  const [editPhone, setEditPhone] = useState(userInfo.phone);
  const [editEmail, setEditEmail] = useState(userInfo.email);
  const [editAddress, setEditAddress] = useState(userInfo.address);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('jojo_user');
    if (stored) {
      const parsed = JSON.parse(stored);
      setUserInfo(parsed);
      setEditName(parsed.name);
      setEditPhone(parsed.phone);
      setEditEmail(parsed.email || 'mdmajedmed20011@gmail.com');
      setEditAddress(parsed.address || 'Agrabad, Chattogram');
    }
  }, [user]);

  const mockAppointments = [
    {
      id: "INV-JOJO-894215",
      serviceTitle: "Royal Bridal Makeover (HD/3D)",
      price: "BDT 15,000",
      date: "2026-07-28",
      time: "11:00 AM",
      status: "Confirmed VIP Slot",
      room: "Private Air-Conditioned Suite 1",
      image: "/assets/gallery-1.jpg"
    },
    {
      id: "INV-JOJO-671239",
      serviceTitle: "Brazilian Keratin Smooth Treatment",
      price: "BDT 8,000",
      date: "2026-08-15",
      time: "01:00 PM",
      status: "Pending Date Deposit",
      room: "Hair Suite 2",
      image: "/assets/gallery-4.jpg"
    },
    {
      id: "INV-JOJO-120984",
      serviceTitle: "Signature Evening Party Makeover",
      price: "BDT 4,500",
      date: "2026-06-10",
      time: "04:00 PM",
      status: "Completed",
      room: "VIP Suite 3",
      image: "/assets/gallery-6.jpg"
    }
  ];

  const handleProfileSave = (e) => {
    e.preventDefault();
    const updated = {
      ...userInfo,
      name: editName,
      phone: editPhone,
      email: editEmail,
      address: editAddress
    };
    setUserInfo(updated);
    localStorage.setItem('jojo_user', JSON.stringify(updated));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleLogoutClick = () => {
    localStorage.removeItem('jojo_user');
    if (onLogout) onLogout();
    navigate('/');
  };

  return (
    <div className="py-8 sm:py-12 pb-24 bg-[#FAF9F6] min-h-screen">
      
      {/* Header Profile Hero Card */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mb-6 sm:mb-10">
        <div className="glass-panel p-4 sm:p-10 rounded-2xl sm:rounded-3xl border border-amber-500/40 bg-white shadow-xl relative overflow-hidden">
          
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-4 sm:gap-6 relative z-10 text-center sm:text-left">
            
            {/* User Avatar & Basic Info */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto">
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-white font-cinzel font-bold text-2xl sm:text-4xl flex items-center justify-center border-4 border-white shadow-xl shrink-0">
                {userInfo.name ? userInfo.name[0].toUpperCase() : 'M'}
              </div>

              <div className="flex flex-col items-center sm:items-start">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                  <h1 className="font-cinzel text-xl sm:text-3xl font-bold text-slate-900">
                    {userInfo.name}
                  </h1>
                  <span className="bg-amber-100 text-amber-950 font-bold text-[9px] sm:text-xs uppercase px-2.5 py-0.5 sm:py-1 rounded-full border border-amber-300 flex items-center gap-1 shadow-sm shrink-0">
                    <Sparkles className="w-3 h-3 fill-amber-600 text-amber-600" />
                    <span>{userInfo.membership || 'VIP Gold Member'}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 text-[11px] sm:text-xs text-slate-600 font-medium">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>{userInfo.phone}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span className="truncate max-w-[180px] sm:max-w-none">{userInfo.email || 'mdmajedmed20011@gmail.com'}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>{userInfo.address || 'Agrabad, Chattogram'}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Metrics & Logout */}
            <div className="grid grid-cols-3 gap-2 w-full lg:w-auto items-center justify-center border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100 sm:flex sm:items-center sm:justify-end">
              <div className="text-center px-2 sm:px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-500 block truncate">Points</span>
                <span className="font-serif font-bold text-amber-950 text-base sm:text-xl">{userInfo.points || 450} Pts</span>
              </div>

              <div className="text-center px-2 sm:px-4 py-2 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-500 block truncate">Bookings</span>
                <span className="font-serif font-bold text-slate-900 text-base sm:text-xl">3</span>
              </div>

              <button
                onClick={handleLogoutClick}
                className="p-2.5 sm:p-3 rounded-2xl bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 transition-colors shadow-sm flex items-center justify-center"
                title="Log Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Main Tabs Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Tabs Pill Bar */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'appointments'
                ? 'gold-gradient-btn text-white shadow-lg scale-105'
                : 'bg-white text-slate-700 hover:text-amber-900 border border-slate-200 shadow-sm'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>My Appointments (আমার বুকিং)</span>
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'favorites'
                ? 'gold-gradient-btn text-white shadow-lg scale-105'
                : 'bg-white text-slate-700 hover:text-amber-900 border border-slate-200 shadow-sm'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Saved Favorites (পছন্দের তালিকা)</span>
          </button>

          <button
            onClick={() => setActiveTab('invoices')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'invoices'
                ? 'gold-gradient-btn text-white shadow-lg scale-105'
                : 'bg-white text-slate-700 hover:text-amber-900 border border-slate-200 shadow-sm'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Vouchers & Invoices (ইনভয়েস)</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'settings'
                ? 'gold-gradient-btn text-white shadow-lg scale-105'
                : 'bg-white text-slate-700 hover:text-amber-900 border border-slate-200 shadow-sm'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Profile Settings (সেটিং)</span>
          </button>
        </div>

        {/* TAB 1: MY APPOINTMENTS */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-slate-900">Appointment History</h2>
              <button
                onClick={() => navigate('/booking')}
                className="gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 shadow-md"
              >
                <Sparkles className="w-4 h-4 fill-white" />
                <span>Book New Session</span>
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockAppointments.map((app) => (
                <div
                  key={app.id}
                  className="glass-panel p-6 rounded-3xl border border-amber-500/30 bg-white shadow-lg flex flex-col justify-between"
                >
                  <div>
                    {/* Status Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-slate-500">
                        {app.id}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        app.status === 'Confirmed VIP Slot'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : app.status === 'Pending Date Deposit'
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {app.status}
                      </span>
                    </div>

                    {/* Service Cover */}
                    <div className="relative h-40 rounded-2xl overflow-hidden mb-4 border border-amber-500/20">
                      <img src={app.image} alt={app.serviceTitle} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
                      <span className="absolute bottom-2.5 left-3 text-white font-serif font-bold text-base">
                        {app.serviceTitle}
                      </span>
                    </div>

                    {/* Schedule info */}
                    <div className="space-y-2 text-xs text-slate-700 font-medium mb-6">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-amber-700" />
                        <span>Date: <strong>{app.date}</strong></span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-amber-700" />
                        <span>Time: <strong>{app.time}</strong></span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-amber-700" />
                        <span>Outlet: <strong>H & M Tower Agrabad</strong></span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 font-bold block">Total Amount</span>
                      <span className="font-serif font-bold text-amber-950 text-base">{app.price}</span>
                    </div>

                    <a
                      href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Inquiry%20regarding%20my%20booking%20${app.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-slate-100 text-amber-900 font-bold text-xs hover:bg-amber-100 transition-colors border border-amber-300"
                    >
                      Studio Chat
                    </a>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: SAVED FAVORITES */}
        {activeTab === 'favorites' && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-slate-900">Your Bookmarked Treatments</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.slice(0, 3).map((srv) => (
                <div key={srv.id} className="glass-panel p-6 rounded-3xl border border-amber-500/30 bg-white shadow-md flex flex-col justify-between">
                  <div>
                    <div className="relative h-44 rounded-2xl overflow-hidden mb-4">
                      <img src={srv.image || "/assets/work.jpg"} alt={srv.title.en} className="w-full h-full object-cover" />
                      <span className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-amber-600 shadow-md">
                        <Heart className="w-4 h-4 fill-amber-600" />
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">{srv.title.en}</h3>
                    <p className="text-slate-600 text-xs leading-relaxed mb-4">{srv.description.en}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="font-serif font-bold text-amber-950 text-base">{srv.price}</span>
                    <button
                      onClick={() => navigate('/booking', { state: { selectedService: srv } })}
                      className="gold-gradient-btn text-white font-bold text-xs uppercase px-4 py-2 rounded-xl shadow-md"
                    >
                      Book Treatment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: VOUCHERS & INVOICES */}
        {activeTab === 'invoices' && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-slate-900">Digital Invoices & Vouchers</h2>
            <div className="glass-panel rounded-3xl p-6 border border-amber-500/30 bg-white shadow-md">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b-2 border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                      <th className="py-3 px-3">Invoice No</th>
                      <th className="py-3 px-3">Service Name</th>
                      <th className="py-3 px-3">Date</th>
                      <th className="py-3 px-3">Amount</th>
                      <th className="py-3 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800 font-medium">
                    {mockAppointments.map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-50">
                        <td className="py-4 px-3 font-mono font-bold text-amber-950">{inv.id}</td>
                        <td className="py-4 px-3 font-serif font-bold">{inv.serviceTitle}</td>
                        <td className="py-4 px-3">{inv.date}</td>
                        <td className="py-4 px-3 font-bold">{inv.price}</td>
                        <td className="py-4 px-3">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                            {inv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PROFILE SETTINGS */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto">
            <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-amber-500/30 bg-white shadow-xl">
              
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-6 pb-3 border-b border-slate-100">
                Edit VIP Client Profile
              </h2>

              {savedSuccess && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Profile updated successfully!</span>
                </div>
              )}

              <form onSubmit={handleProfileSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Contact Phone</label>
                    <input
                      type="tel"
                      required
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City / Area Address</label>
                  <input
                    type="text"
                    value={editAddress}
                    onChange={(e) => setEditAddress(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-amber-500 font-semibold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-xl hover:scale-[1.02] transition-all mt-4"
                >
                  Save Profile Changes
                </button>
              </form>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
