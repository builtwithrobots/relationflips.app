// File: app/sign-in/[[...sign-in]]/page.tsx
// Created: 2024-12-08
// Version: 4.0.0
// Last Version: 3.2.0
// RelationFlips™ - Clean Branded Sign-In Experience
// CHANGES v4.0.0: Ground-up rebuild - teal-coral gradient, white text with drop shadow, no animations

import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import { ArrowLeft, Heart, Users, Sparkles, MessageSquareHeart } from "lucide-react";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding (Desktop Only) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#2d7d7d] to-[#ff6f61] p-12 items-center justify-center relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-white/30 blur-xl"></div>
          <div className="absolute bottom-32 left-20 w-24 h-24 rounded-full bg-white/20 blur-lg"></div>
          <div className="absolute top-1/2 right-1/3 w-16 h-16 rounded-full bg-white/15 blur-md"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center text-white max-w-md space-y-8">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <MessageSquareHeart className="w-14 h-14 drop-shadow-md" />
            <span className="text-4xl font-bold tracking-tight drop-shadow-md">
              RelationFlips™
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold leading-tight drop-shadow-md">
              Welcome Back
            </h1>
            <p className="text-xl text-white/90 leading-relaxed drop-shadow-sm">
              Continue building deeper, more meaningful connections.
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-4 pt-8">
            <div className="flex items-start gap-3 text-left">
              <Heart className="w-6 h-6 flex-shrink-0 mt-1 drop-shadow-md" />
              <div>
                <p className="font-semibold drop-shadow-sm">1,500+ Questions</p>
                <p className="text-sm text-white/80 drop-shadow-sm">
                  Psychology-backed conversation starters
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-left">
              <Users className="w-6 h-6 flex-shrink-0 mt-1 drop-shadow-md" />
              <div>
                <p className="font-semibold drop-shadow-sm">12 Foundations</p>
                <p className="text-sm text-white/80 drop-shadow-sm">
                  Trust, intimacy, communication & more
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-left">
              <Sparkles className="w-6 h-6 flex-shrink-0 mt-1 drop-shadow-md" />
              <div>
                <p className="font-semibold drop-shadow-sm">AI-Powered Insights</p>
                <p className="text-sm text-white/80 drop-shadow-sm">
                  Relationship intelligence with Plus
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Sign In Form */}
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
              Sign In to Your Account
            </h2>
            <p className="text-gray-600">
              Continue your relationship journey
            </p>
          </div>

          {/* Clerk Sign In Component */}
          <div>
            <SignIn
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

          {/* Sign Up Link */}
          <div className="text-center pt-4">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link 
                href="/sign-up" 
                className="text-[#ff6f61] hover:text-[#ff5548] font-semibold transition-colors duration-200"
              >
                Sign up for free
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
