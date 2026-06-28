"use client";

import Image from "next/image";
import { toast } from "react-toastify";
import { Post } from "@/hooks/apiUtils";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";
import Loader from "@/components/common/Loader";
import {
  IoEye,
  IoEyeOff,
  IoLogInOutline,
  IoShieldCheckmarkOutline,
  IoLayersOutline,
  IoConstructOutline,
} from "react-icons/io5";

const Login: React.FC = () => {
  const router = useRouter();
  const { token, login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    router.prefetch("/dashboard");
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response: any = await Post("/api/admin/login", {
        email,
        password,
      });

      if (response?.success) {
        login(response.token, response.user);
        toast.success("Welcome back to Glaztech!");
      } else {
        toast.warn("Invalid credentials. Please contact your administrator.");
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred during sign in");
    } finally {
      setLoading(false);
    }
  };

  if (!hasMounted || token) return <Loader />;

  return (
    <div className="relative h-screen bg-[#0f172a] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Architectural Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#0891b2 1px, transparent 1px), linear-gradient(90deg, #0891b2 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      
      {/* Animated Blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-sky-900/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-5xl max-h-[90vh] flex flex-col md:flex-row bg-white rounded-[2rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border border-white/10"
      >
        {/* LEFT PANEL: Branding & Visuals */}
        <div className="hidden md:flex flex-1 relative bg-slate-900 overflow-hidden">
          {/* Background Image */}
          <Image 
            src="/assets/image/hero1.png"
            alt="Glaztech Architecture"
            fill
            className="object-cover opacity-60 mix-blend-luminosity hover:scale-105 transition-transform duration-[10s]"
          />
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/80 to-cyan-900/40" />
          
          <div className="relative h-full w-full p-8 lg:p-12 flex flex-col justify-between z-10">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-10 w-10 bg-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-900/50">
                  <IoLayersOutline className="text-white text-2xl" />
                </div>
                <span className="text-white font-bold tracking-[0.2em] uppercase text-xs">
                  Glaztech Admin Portal
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-light text-white leading-tight mb-6">
                Redefining <br />
                <span className="italic font-serif text-cyan-400">Architectural</span> <br />
                Systems.
              </h1>
              
              <div className="space-y-4">
                <p className="text-slate-300 text-sm max-w-xs leading-relaxed">
                  Managing premium aluminium and glass solutions for modern living spaces since 2009.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <FeatureItem 
                icon={<IoShieldCheckmarkOutline />}
                title="Secure Hub"
                desc="Authorized personnel access only"
              />
              <FeatureItem 
                icon={<IoConstructOutline />}
                title="Ops Management"
                desc="Full control over project systems"
              />
            </div>
            
            <div className="text-slate-500 text-[10px] uppercase tracking-[0.3em]">
              © {new Date().getFullYear()} Glaztech Aluminium & Glass LLC.
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Login Form */}
        <div className="flex-[0.8] lg:flex-[0.7] bg-white p-6 sm:p-10 lg:p-14 flex flex-col justify-center overflow-y-auto no-scrollbar">
          <div className="mb-6 lg:mb-8 text-center md:text-left">
            <div className="inline-block md:hidden mb-6">
                <Image 
                    src="/assets/logo/logo.webp"
                    alt="Glaztech"
                    width={180}
                    height={60}
                    className="object-contain"
                />
            </div>
            <div className="hidden md:block mb-8">
                <Image 
                    src="/assets/logo/logo.webp"
                    alt="Glaztech"
                    width={220}
                    height={80}
                    className="object-contain"
                />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Administrative Sign In</h2>
            <p className="text-slate-500 text-sm">Welcome back. Please enter your credentials to access the console.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 ml-1">
                E-Mail Address
              </label>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@glaztech.ae"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600/20 focus:border-cyan-600 transition-all text-slate-800 placeholder:text-slate-400 shadow-sm"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  Password
                </label>
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[10px] font-bold text-cyan-600 uppercase tracking-[0.1em] hover:text-cyan-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600/20 focus:border-cyan-600 transition-all text-slate-800 placeholder:text-slate-400 shadow-sm pr-12"
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none">
                    {showPassword ? <IoEye /> : <IoEyeOff />}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full bg-slate-900 hover:bg-cyan-700 text-white rounded-2xl py-4 font-bold text-sm tracking-wide transition-all duration-300 overflow-hidden shadow-xl shadow-slate-900/10 active:scale-[0.98] disabled:opacity-70"
            >
              <div className="relative z-10 flex items-center justify-center gap-2">
                <IoLogInOutline className="text-xl" />
                <span>{loading ? "Verifying..." : "Sign Into Dashboard"}</span>
              </div>
              {/* Shimmer Effect */}
              <div className="absolute inset-0 w-1/4 h-full bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            </button>
          </form>

          <div className="mt-12 flex items-center justify-between text-[10px] text-slate-400 uppercase tracking-widest font-medium">
            <span className="h-[1px] bg-slate-100 flex-1" />
            <span className="mx-4">Authorized Access Only</span>
            <span className="h-[1px] bg-slate-100 flex-1" />
          </div>
        </div>
      </motion.div>

      {/* Styles for the shimmer animation */}
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(400%) skewX(-12deg); }
        }
      `}</style>
    </div>
  );
};

export default Login;

/* Helper Components */

const FeatureItem = ({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) => (
  <div className="flex items-start gap-4 backdrop-blur-md bg-white/5 border border-white/10 p-4 rounded-2xl">
    <div className="p-2 bg-cyan-600/20 rounded-lg text-cyan-400">
      {icon}
    </div>
    <div>
      <p className="text-sm font-bold text-white tracking-wide">{title}</p>
      <p className="text-[11px] text-slate-400">{desc}</p>
    </div>
  </div>
);
