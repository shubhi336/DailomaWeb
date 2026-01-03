import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";

export default function ProfilePage() {
  const { user, logout, login, token } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ username: "", email: "" });
  const [saving, setSaving] = useState(false);
  const [uploadingPicture, setUploadingPicture] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileRef = useRef();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/profile");
        setProfile(res.data.data);
        setForm({ username: res.data.data.username, email: res.data.data.email });
      } catch {
        toast.error("Failed to load profile.");
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await api.patch("/profile", form);
      setProfile(res.data.data);
      // Update auth context with new username
      login(token, { ...user, ...res.data.data });
      setEditing(false);
      toast.success("Profile updated successfully! ✅");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    toast.success("Logged out successfully.");
  };

  // Handle file selection - show preview without uploading yet
  const handleAvatarSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB.");
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error("Please select a valid image file.");
      return;
    }

    setSelectedFile(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  // Upload picture to backend
  const handleUploadPicture = async () => {
    if (!selectedFile) {
      toast.error("No file selected.");
      return;
    }

    setUploadingPicture(true);
    try {
      const formData = new FormData();
      formData.append('profilePicture', selectedFile);

      const res = await api.put("/profile/picture", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Update profile with the new picture path from backend
      setProfile(res.data.data);
      login(token, { ...user, ...res.data.data });
      setSelectedFile(null);
      setPreviewImage(null);
      toast.success("Profile picture updated successfully! ✅");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to upload profile picture.");
      // Reset preview on error
      setPreviewImage(null);
      setSelectedFile(null);
    } finally {
      setUploadingPicture(false);
    }
  };

  // Cancel picture upload and clear preview
  const handleCancelPictureUpload = () => {
    setPreviewImage(null);
    setSelectedFile(null);
    fileRef.current.value = '';
  };

  const getProfilePictureUrl = () => {
    // Use preview image if user just selected a file, otherwise use the one from backend
    if (previewImage) return previewImage;
    if (profile?.profile_picture) {
      // If it's already an absolute URL, use it as-is
      if (profile.profile_picture.startsWith('http')) {
        return profile.profile_picture;
      }
      // Use relative path — Vite proxy forwards /uploads/* to backend port 5000
      return profile.profile_picture;
    }
    return null;
  };

  const bookedButtons = [
    { label: "Booked Caterers", icon: "🍽️", path: "/landing/booked-caterers" },
    { label: "Booked Venues", icon: "📍", path: "/landing/booked-venues" },
    { label: "Booked Cars", icon: "🚗", path: "/landing/booked-cars" },
    { label: "Booked Decorators", icon: "✿", path: "/landing/booked-decorators" },
  ];

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0d1b3e" }}>
        <div className="text-white text-xl animate-pulse">Loading profile...</div>
      </div>
    );
  }

  const profilePictureUrl = getProfilePictureUrl();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0d1b3e", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;700&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .fade-up{animation:fadeUp 0.4s ease both}
      `}</style>

      <Navbar onSidebarToggle={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex items-center justify-center px-8 py-10">
        <div className="w-full max-w-4xl">
          {!editing ? (
            <div className="bg-white rounded-3xl p-8 shadow-2xl fade-up">
              <div className="rounded-2xl p-6 flex items-center justify-between mb-8" style={{ background: "#0d1b3e" }}>
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 rounded-full border-4 border-red-600 overflow-hidden flex-shrink-0">
                    {profilePictureUrl
                      ? <img src={profilePictureUrl} alt="avatar" className="w-full h-full object-cover" />
                      : <div className="w-full h-full bg-gray-400 flex items-center justify-center text-white text-2xl">👤</div>
                    }
                  </div>
                  <div>
                    <p className="text-white font-bold text-2xl">{profile.username}</p>
                    <p className="text-gray-400 text-sm mt-1">{profile.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setEditing(true)}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-7 py-3 rounded-full text-base transition-all active:scale-95"
                >
                  Edit profile
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {bookedButtons.map(({ label, icon, path }) => (
                  <Link
                    key={label}
                    to={path}
                    className="flex items-center gap-4 border-2 border-black rounded-full px-6 py-4 text-black font-bold text-lg hover:bg-gray-50 transition-colors text-left"
                  >
                    <span className="text-2xl">{icon}</span>
                    {label}
                  </Link>
                ))}
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white font-black px-10 py-3 rounded-full text-base tracking-widest transition-all active:scale-95"
                >
                  LOG OUT →
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl p-10 shadow-2xl fade-up" style={{ background: "#c0392b" }}>
              <h1 className="text-black font-black text-4xl text-center mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Edit profile</h1>
              <div className="flex gap-12 items-start">
                <div className="flex flex-col items-center gap-3 flex-shrink-0">
                  <div className="w-48 h-48 rounded-full border-4 border-black overflow-hidden cursor-pointer" onClick={() => fileRef.current.click()}>
                    {profilePictureUrl
                      ? <img src={profilePictureUrl} alt="avatar" className="w-full h-full object-cover" />
                      : <div className="w-full h-full bg-gray-300 flex items-center justify-center text-5xl">👤</div>
                    }
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarSelect} />
                  <button
                    type="button"
                    onClick={() => fileRef.current.click()}
                    disabled={uploadingPicture}
                    className="text-white font-medium text-sm hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploadingPicture ? "Uploading..." : "Change/Upload picture"}
                  </button>

                  {selectedFile && (
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={handleUploadPicture}
                        disabled={uploadingPicture}
                        className="bg-white text-black font-bold px-4 py-2 rounded-full text-xs hover:bg-gray-100 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {uploadingPicture ? "Uploading..." : "Upload"}
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelPictureUpload}
                        disabled={uploadingPicture}
                        className="bg-gray-600 text-white font-bold px-4 py-2 rounded-full text-xs hover:bg-gray-700 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex-1 flex flex-col gap-5 justify-center mt-4">
                  <div>
                    <label className="block text-[#0d1b3e] font-medium text-sm mb-2">Username :</label>
                    <input name="username" value={form.username} onChange={handleChange} className="w-full px-5 py-3 rounded-full bg-white/95 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#0d1b3e]/30" />
                  </div>
                  <div>
                    <label className="block text-[#0d1b3e] font-medium text-sm mb-2">Email Address :</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} className="w-full px-5 py-3 rounded-full bg-white/95 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-[#0d1b3e]/30" />
                  </div>
                  <div className="flex gap-4 mt-2">
                    <button onClick={handleSave} disabled={saving} className="flex-1 bg-white text-black font-black text-lg py-3 rounded-full hover:bg-gray-100 active:scale-95 transition-all disabled:opacity-60" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {saving ? "Saving..." : "Change"}
                    </button>
                    <button onClick={() => setEditing(false)} className="px-6 bg-[#0d1b3e] text-white font-bold text-sm py-3 rounded-full hover:bg-[#1a2d5a] active:scale-95 transition-all">Cancel</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}