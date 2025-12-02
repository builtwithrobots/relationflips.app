// File: app/(marketing)/page.tsx
// Created: 2024-11-30
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Landing Page
// CHANGES v1.1.0: Added elite-mesh animated background to Hero section

import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Heart, BookOpen, Sparkles, MessageCircle, Mic, Brain } from '@/lib/icons';
import { AnimatedBackground } from '@/components/backgrounds/AnimatedBackground';

function Hero() {
  return (
    <AnimatedBackground variant="elite-mesh" intensity="moderate">
      <div className="relative isolate overflow-hidden pt-14">
        <Container>
          <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
            <div className="text-center">
              <Badge variant="coral" className="mb-8">
                Psychology-backed conversations
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Deepen your relationships through meaningful conversation
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Transform how you connect with the people who matter most. AI-powered conversation tools designed by relationship psychologists.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button href="/sign-up" size="lg">
                  Get started free
                </Button>
                <Button href="/#products" variant="outline" size="lg">
                  Explore products
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </AnimatedBackground>
  );
}

function Features() {
  const features = [
    {
      name: '1,500+ Expert Questions',
      description: 'Psychology-backed questions designed by relationship experts to spark genuine connection.',
      icon: MessageCircle,
    },
    {
      name: 'AI-Powered Insights',
      description: 'Get personalized relationship insights powered by advanced AI analysis.',
      icon: Brain,
    },
    {
      name: 'Voice Conversations',
      description: 'Record and transcribe your conversations for deeper reflection and analysis.',
      icon: Mic,
    },
  ];

  return (
    <div id="features" className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl lg:text-center">
          <Badge variant="coral">Features</Badge>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything you need to strengthen relationships
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Powerful tools backed by relationship science to help you connect on a deeper level.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <feature.icon className="h-5 w-5 flex-none text-coral-500" aria-hidden="true" />
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </div>
  );
}

function Products() {
  const products = [
    {
      name: 'FlipRelationships',
      description: 'Deepen intimacy with your partner through expert-guided conversations',
      icon: Heart,
      badge: 'Available Now',
      badgeVariant: 'green' as const,
      price: '$19.99/mo',
      features: ['1,500+ questions', 'AI insights', 'Voice recording', 'Progress tracking'],
    },
    {
      name: 'FlipJournal',
      description: 'Daily reflection prompts for personal growth and self-awareness',
      icon: BookOpen,
      badge: 'Coming Soon',
      badgeVariant: 'yellow' as const,
      price: 'TBD',
      features: ['Daily prompts', 'AI analysis', 'Mood tracking', 'Growth insights'],
    },
    {
      name: 'FlipGames',
      description: 'Fun conversation starters for groups and social gatherings',
      icon: Sparkles,
      badge: 'Coming Soon',
      badgeVariant: 'yellow' as const,
      price: 'TBD',
      features: ['Party mode', '2-10 players', 'Multiple categories', 'Quick sessions'],
    },
  ];

  return (
    <div id="products" className="bg-gray-50 py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl lg:text-center">
          <Badge variant="coral">Products</Badge>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Choose your conversation experience
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Three products, one platform. Subscribe to what you need or unlock everything with Premium.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.name} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <product.icon className="h-8 w-8 text-coral-500" />
                  <Badge variant={product.badgeVariant}>{product.badge}</Badge>
                </div>
                <CardTitle className="mt-4">{product.name}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-2xl font-bold text-gray-900 mb-4">{product.price}</p>
                <ul className="space-y-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-gray-600">
                      <span className="mr-2 text-coral-500">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  href={product.badge === 'Available Now' ? '/sign-up' : '#'} 
                  className="w-full"
                  variant={product.badge === 'Available Now' ? 'solid' : 'outline'}
                >
                  {product.badge === 'Available Now' ? 'Get Started' : 'Coming Soon'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Features />
      <Products />
    </>
  );
}
