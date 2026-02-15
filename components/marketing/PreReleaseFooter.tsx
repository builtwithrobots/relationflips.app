// File: components/marketing/PreReleaseFooter.tsx
// Created: 2026-01-25
// Version: 1.3.0
// Last Version: 1.2.0
// RelationFlips™ - Pre-Release Landing Page Footer
// CHANGES v1.3.0: Replace mailto links with copy-to-clipboard email display
// Purpose: Simplified footer for pre-launch waitlist campaign

'use client';

import { useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { Modal } from '@/components/ui/Modal';
import { Copy, Check } from '@/lib/icons';

type FooterModal = 'privacy' | 'terms' | 'contact' | null;

function CopyableEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <span className="inline-flex items-center gap-2 bg-gray-50 rounded-md px-3 py-1.5">
      <span className="text-coral-500 font-medium select-all">{email}</span>
      <button
        onClick={handleCopy}
        className="text-gray-400 hover:text-coral-500 transition-colors"
        aria-label="Copy email"
      >
        {copied ? (
          <Check className="w-4 h-4 text-green-500" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
    </span>
  );
}

const socialLinks = [
  {
    name: 'Facebook',
    href: '#',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          fillRule="evenodd"
          d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: '#',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          fillRule="evenodd"
          d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: 'X',
    href: '#',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2002L10.0765 13.0074L3.2002 21H4.75404L10.7663 14.0113L15.5685 21H20.8131L13.6819 10.6218H13.6823ZM11.5541 13.0956L10.8574 12.0991L5.31391 4.16971H7.70053L12.1742 10.5689L12.8709 11.5655L18.6861 19.8835H16.2995L11.5541 13.096V13.0956Z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: '#',
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          fillRule="evenodd"
          d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
];

export function PreReleaseFooter() {
  const [activeModal, setActiveModal] = useState<FooterModal>(null);

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        {/* Main Content */}
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-4">
            <Logo size={32} className="w-8 h-8 text-coral-500" />
            <span className="text-2xl font-bold text-gray-900">RelationFlips</span>
          </div>

          {/* Tagline */}
          <p className="text-sm text-gray-600 max-w-md mb-8">
            Transform your relationship through meaningful conversations.
            Join the waitlist for early access.
          </p>

          {/* Social Links */}
          <div className="flex gap-6 mb-8">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-400 hover:text-coral-500 transition-colors"
                aria-label={item.name}
              >
                <item.icon className="w-6 h-6" />
              </a>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-600 mb-6">
            <button
              onClick={() => setActiveModal('privacy')}
              className="hover:text-coral-500 transition-colors"
            >
              Privacy Policy
            </button>
            <span className="text-gray-300">&bull;</span>
            <button
              onClick={() => setActiveModal('terms')}
              className="hover:text-coral-500 transition-colors"
            >
              Terms of Service
            </button>
            <span className="text-gray-300">&bull;</span>
            <button
              onClick={() => setActiveModal('contact')}
              className="hover:text-coral-500 transition-colors"
            >
              Contact Us
            </button>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} RelationFlips. All rights reserved.
          </p>

          {/* Pre-Release Badge */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-coral-50 rounded-full">
            <div className="w-2 h-2 bg-coral-500 rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-coral-700 uppercase tracking-wide">
              Pre-Launch &bull; Join Waitlist
            </span>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <Modal
        open={activeModal === 'privacy'}
        onClose={() => setActiveModal(null)}
        variant="info"
        size="md"
        title="Privacy Policy"
        showCloseButton
        primaryAction={{
          label: 'Got It',
          onClick: () => setActiveModal(null),
          variant: 'coral',
        }}
      >
        <div className="space-y-3">
          <p>RelationFlips is committed to protecting your privacy.</p>
          <p>
            During this pre-launch phase, we only collect your email address and
            name to manage your waitlist spot and send you launch updates.
          </p>
          <p>
            We will never sell or share your personal information with third
            parties. A full privacy policy will be available when the product
            launches.
          </p>
          <div className="pt-1 text-gray-500 text-xs">
            <p className="mb-1.5">Questions? Reach out at</p>
            <CopyableEmail email="security@relationflips.com" />
          </div>
        </div>
      </Modal>

      {/* Terms of Service Modal */}
      <Modal
        open={activeModal === 'terms'}
        onClose={() => setActiveModal(null)}
        variant="info"
        size="md"
        title="Terms of Service"
        showCloseButton
        primaryAction={{
          label: 'Got It',
          onClick: () => setActiveModal(null),
          variant: 'coral',
        }}
      >
        <div className="space-y-3">
          <p>By joining the RelationFlips waitlist, you agree to the following:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
            <li>You are providing your information voluntarily to receive launch updates and early access.</li>
            <li>You may unsubscribe from communications at any time.</li>
            <li>RelationFlips is currently in pre-launch and features are subject to change.</li>
          </ul>
          <p>
            Full terms of service will be published when the product officially
            launches.
          </p>
          <div className="pt-1 text-gray-500 text-xs">
            <p className="mb-1.5">Questions? Reach out at</p>
            <CopyableEmail email="hello@relationflips.com" />
          </div>
        </div>
      </Modal>

      {/* Contact Us Modal */}
      <Modal
        open={activeModal === 'contact'}
        onClose={() => setActiveModal(null)}
        variant="info"
        size="md"
        title="Contact Us"
        showCloseButton
        primaryAction={{
          label: 'Got It',
          onClick: () => setActiveModal(null),
          variant: 'coral',
        }}
      >
        <div className="space-y-3">
          <p>We&apos;d love to hear from you!</p>
          <p>
            Whether you have questions about the waitlist, feedback on the
            concept, or just want to say hi — drop us a line and we&apos;ll get
            back to you as soon as possible.
          </p>
          <div className="bg-gray-50 rounded-lg px-4 py-3">
            <p className="font-medium text-gray-900 text-sm mb-1.5">Email</p>
            <CopyableEmail email="hello@relationflips.com" />
          </div>
          <p className="text-gray-500">
            Follow us on social media for the latest updates.
          </p>
        </div>
      </Modal>
    </footer>
  );
}
