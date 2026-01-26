#!/usr/bin/env node

/**
 * Environment Variables Diagnostic Script
 * Checks if required environment variables are set for local development
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Checking RelationFlips™ Environment Variables...\n');

// Check if .env.local exists
const envLocalPath = path.join(process.cwd(), '.env.local');
const envLocalExists = fs.existsSync(envLocalPath);

console.log(`📁 .env.local file: ${envLocalExists ? '✅ Found' : '❌ Not found'}`);

if (!envLocalExists) {
  console.log('\n⚠️  Create .env.local file and add your environment variables');
  console.log('   See .env.local template or .env.example for required variables\n');
}

// Load environment variables
require('dotenv').config({ path: envLocalPath });

// Required variables for /waitlist to work
const requiredVars = {
  'NEXT_PUBLIC_SUPABASE_URL': 'Supabase Database URL',
  'SUPABASE_SERVICE_ROLE_KEY': 'Supabase Service Role Key (keep secret!)',
};

// Optional but recommended for full functionality
const optionalVars = {
  'CLERK_SECRET_KEY': 'Clerk Authentication',
  'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY': 'Clerk Public Key',
  'ANTHROPIC_API_KEY': 'Claude AI (for insights)',
  'ASSEMBLY_AI_API_KEY': 'Assembly AI (for voice transcription)',
  'STRIPE_SECRET_KEY': 'Stripe Payments',
  'NEXT_PUBLIC_POSTHOG_KEY': 'PostHog Analytics',
};

console.log('\n📋 Required Variables (for /waitlist API routes):');
let allRequiredSet = true;
for (const [key, description] of Object.entries(requiredVars)) {
  const isSet = !!process.env[key];
  const status = isSet ? '✅' : '❌';
  console.log(`   ${status} ${key}`);
  console.log(`      ${description}`);
  if (!isSet) {
    allRequiredSet = false;
    console.log(`      ⚠️  Missing - waitlist hero will fail to load`);
  }
}

console.log('\n📋 Optional Variables (for other features):');
for (const [key, description] of Object.entries(optionalVars)) {
  const isSet = !!process.env[key];
  const status = isSet ? '✅' : '⚪';
  console.log(`   ${status} ${key}`);
  console.log(`      ${description}`);
}

console.log('\n' + '='.repeat(60));

if (allRequiredSet) {
  console.log('✅ All required environment variables are set!');
  console.log('   You can now run: npm run dev');
} else {
  console.log('❌ Missing required environment variables');
  console.log('\n📖 How to fix:');
  console.log('   1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables');
  console.log('   2. Copy NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  console.log('   3. Add them to .env.local file');
  console.log('   4. Run this script again to verify');
  console.log('\n   OR use Vercel CLI:');
  console.log('   $ vercel env pull .env.local');
}

console.log('='.repeat(60) + '\n');

process.exit(allRequiredSet ? 0 : 1);
