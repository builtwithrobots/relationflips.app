// File: app/sign-up/[[...sign-up]]/page.tsx
// Created: 2024-12-08
// Version: 2.0.0
// Last Version: 1.1.0
// RelationFlips™ - Branded Sign-Up Experience with T&C Disclosure
// CHANGES v2.0.0: Complete brand redesign with coral/peach/teal palette

import { SignUp } from "@clerk/nextjs";
import Link from "next/link";
import { HeartHandshake, ArrowLeft, Check, Heart, Users, Sparkles } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-[#ffd9c0]/10 to-gray-50">
      <div className="flex min-h-screen">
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
              <HeartHandshake className="w-14 h-14" />
              <span className="text-4xl font-bold tracking-tight">RelationFlips™</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl font-bold leading-tight">
                Start Your Journey Today
              </h1>
              <p className="text-xl text-white/90 leading-relaxed">
                Join thousands of couples building stronger relationships through meaningful conversations.
              </p>
            </div>

            {/* What You'll Get */}
            <div className="space-y-4 pt-8">
              <div className="flex items-start gap-3 text-left">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mt-1">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold">Instant Access</p>
                  <p className="text-sm text-white/80">Start your first FlipSession in minutes</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-left">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mt-1">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold">Expert Questions</p>
                  <p className="text-sm text-white/80">Psychology-backed conversation starters</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-left">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mt-1">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold">12 Foundations</p>
                  <p className="text-sm text-white/80">Trust, communication, intimacy & more</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-left">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mt-1">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold">Mobile Optimized</p>
                  <p className="text-sm text-white/80">Perfect for in-person conversations</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Sign Up Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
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
                <HeartHandshake className="w-10 h-10 text-[#ff6f61]" />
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
                    // Container
                    rootBox: "w-full",
                    card: "shadow-none border-0 bg-transparent",
                    
                    // Header (hidden - we have custom header above)
                    headerTitle: "hidden",
                    headerSubtitle: "hidden",
                    
                    // Social Buttons
                    socialButtonsBlockButton: 
                      "bg-white border-2 border-gray-200 hover:border-[#ff6f61] hover:bg-[#ff6f61]/5 text-gray-700 font-medium rounded-xl h-12 transition-all duration-200 shadow-sm hover:shadow-md",
                    socialButtonsBlockButtonText: "font-medium text-gray-700",
                    socialButtonsIconButton: "border-gray-200",
                    
                    // Divider
                    dividerLine: "bg-gray-200",
                    dividerText: "text-gray-500 font-medium text-sm px-4",
                    
                    // Form Fields
                    formFieldInput: 
                      "border-2 border-gray-200 rounded-xl h-12 px-4 text-gray-900 focus:border-[#ff6f61] focus:ring-2 focus:ring-[#ff6f61]/20 transition-all duration-200",
                    formFieldLabel: "text-gray-700 font-medium mb-2 text-sm",
                    
                    // Primary Button
                    formButtonPrimary: 
                      "bg-gradient-to-r from-[#ff6f61] to-[#ff5548] hover:from-[#ff5548] hover:to-[#e84a3a] text-white font-semibold rounded-xl h-12 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02]",
                    
                    // Links
                    footerActionLink: "text-[#ff6f61] hover:text-[#ff5548] font-medium transition-colors duration-200",
                    identityPreviewEditButton: "text-[#ff6f61] hover:text-[#ff5548]",
                    formResendCodeLink: "text-[#ff6f61] hover:text-[#ff5548] font-medium",
                    
                    // OTP Fields
                    otpCodeFieldInput: 
                      "border-2 border-gray-200 rounded-lg focus:border-[#ff6f61] focus:ring-2 focus:ring-[#ff6f61]/20 text-center font-mono",
                    
                    // Alert/Error
                    alertText: "text-red-600 text-sm",
                    formFieldErrorText: "text-red-600 text-sm mt-1",
                    
                    // Footer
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
                routing="path"
                path="/sign-up"
                signInUrl="/sign-in"
              />
            </div>

            {/* Terms & Privacy Disclosure */}
            <div className="text-center pt-4 space-y-4">
              <p className="text-xs text-gray-600 leading-relaxed">
                By creating an account, you agree to our{" "}
                <Link 
                  href="/terms-of-service" 
                  className="text-[#ff6f61] hover:text-[#ff5548] font-medium underline underline-offset-2"
                  target="_blank"
                >
                  Terms of Service
                </Link>
                {" "}and{" "}
                <Link 
                  href="/privacy-policy" 
                  className="text-[#ff6f61] hover:text-[#ff5548] font-medium underline underline-offset-2"
                  target="_blank"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              {/* Sign In Link */}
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
    </div>
  );
}
