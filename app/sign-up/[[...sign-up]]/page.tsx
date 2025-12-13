// File: app/sign-up/[[...sign-up]]/page.tsx
// Created: 2024-12-08
// Version: 5.0.0
// Last Version: 4.1.0
// RelationFlips™ - Premium Dark Sign-Up Experience
// CHANGES v5.0.0: Dark charcoal left panel with feature cards and icon animations

import { SignUp } from "@clerk/nextjs";
import Link from "next/link";
import { ArrowLeft, Heart, Users, Sparkles, MessageSquareHeart, Zap } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Premium Dark Branding (Desktop Only) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gray-900 p-12 items-center justify-center relative overflow-hidden">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute inset-0" 
            style={{
              backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />
        </div>
        
        {/* Subtle Glow */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#ff6f61] rounded-full blur-3xl opacity-10" />
        
        {/* Content */}
        <div className="relative z-10 max-w-md space-y-6 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <MessageSquareHeart className="w-16 h-16 text-[#ff6f61]" />
            <span className="text-4xl font-bold text-white">RelationFlips™</span>
          </div>

          {/* Headline */}
          <div className="space-y-3 mb-6">
            <h1 className="text-3xl font-bold text-white leading-tight">Start Your Journey</h1>
            <p className="text-base text-gray-300 leading-relaxed">
              Transform conversations into deeper connections.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid gap-4 pt-4">
            {/* VibeCheck */}
            <div className="group bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700 text-left cursor-pointer transition-all hover:bg-gray-800/70 hover:border-gray-600">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110">
                  <Zap className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">VibeCheck™</p>
                  <p className="text-sm text-gray-400 mt-1">Adjust intensity in real-time to prevent emotional overwhelm</p>
                </div>
              </div>
            </div>

            {/* 1,500+ Questions */}
            <div className="group bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700 text-left cursor-pointer transition-all hover:bg-gray-800/70 hover:border-gray-600">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110">
                  <Heart className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">1,500+ Questions</p>
                  <p className="text-sm text-gray-400 mt-1">Psychology-backed conversation starters</p>
                </div>
              </div>
            </div>

            {/* 12 Foundations */}
            <div className="group bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700 text-left cursor-pointer transition-all hover:bg-gray-800/70 hover:border-gray-600">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110">
                  <Users className="w-5 h-5 text-teal-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">12 Foundations</p>
                  <p className="text-sm text-gray-400 mt-1">Trust, intimacy, communication & more</p>
                </div>
              </div>
            </div>

            {/* InsightEngine™ */}
            <div className="group bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700 text-left cursor-pointer transition-all hover:bg-gray-800/70 hover:border-gray-600">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="font-semibold text-white">InsightEngine™</p>
                  <p className="text-sm text-gray-400 mt-1">Reveals patterns and breakthrough insights hidden in your conversations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md space-y-8">
          {/* Back to Home Link */}
          <div>
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-[#ff6f61] transition-colors text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>

          {/* Mobile Logo */}
          <div className="lg:hidden text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <MessageSquareHeart className="w-10 h-10 text-[#ff6f61]" />
              <span className="text-3xl font-bold text-gray-900">RelationFlips™</span>
            </div>
          </div>

          {/* Welcome Text */}
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-gray-900">
              Create Your Account
            </h2>
            <p className="text-gray-600">
              Start building deeper connections today
            </p>
          </div>

          {/* Clerk Sign Up Component */}
          <div>
            <SignUp
              appearance={{
                elements: {
                  rootBox: "w-full",
                  card: "shadow-none border-0 bg-transparent",
                  headerTitle: "hidden",
                  headerSubtitle: "hidden",
                  socialButtonsBlockButton: 
                    "bg-white border-2 border-gray-200 hover:border-[#ff6f61] hover:bg-[#ff6f61]/5 text-gray-700 font-medium rounded-xl h-12 transition-all duration-200 shadow-sm hover:shadow-md",
                  socialButtonsBlockButtonText: "font-medium text-gray-700",
                  dividerLine: "bg-gray-200",
                  dividerText: "text-gray-500 font-medium text-sm px-4",
                  formFieldInput: 
                    "border-2 border-gray-200 rounded-xl h-12 px-4 text-gray-900 focus:border-[#ff6f61] focus:ring-2 focus:ring-[#ff6f61]/20 transition-all duration-200",
                  formFieldLabel: "text-gray-700 font-medium mb-2 text-sm",
                  formButtonPrimary: 
                    "bg-gradient-to-r from-[#ff6f61] to-[#ff5548] hover:from-[#ff5548] hover:to-[#e84a3a] text-white font-semibold rounded-xl h-12 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]",
                  footerActionLink: "text-[#ff6f61] hover:text-[#ff5548] font-medium transition-colors duration-200",
                  identityPreviewEditButton: "text-[#ff6f61] hover:text-[#ff5548]",
                  formResendCodeLink: "text-[#ff6f61] hover:text-[#ff5548] font-medium",
                  otpCodeFieldInput: 
                    "border-2 border-gray-200 rounded-lg focus:border-[#ff6f61] focus:ring-2 focus:ring-[#ff6f61]/20 text-center font-mono",
                  alertText: "text-red-600 text-sm",
                  formFieldErrorText: "text-red-600 text-sm mt-1",
                  footerPages: "gap-2",
                  footerPagesLink: "text-gray-600 hover:text-[#ff6f61] transition-colors duration-200",
                },
                variables: {
                  colorPrimary: "#ff6f61",
                  colorBackground: "#ffffff",
                  colorText: "#333333",
                  colorTextSecondary: "#6b7280",
                  colorInputBackground: "#ffffff",
                  colorInputText: "#333333",
                  borderRadius: "0.75rem",
                  spacingUnit: "1rem"
                }
              }}
            />
          </div>

          {/* Sign In Link */}
          <div className="text-center pt-4">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link 
                href="/sign-in" 
                className="text-[#ff6f61] hover:text-[#ff5548] font-semibold transition-colors duration-200"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
