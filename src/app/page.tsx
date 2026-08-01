'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Users, TrendingUp, Award, Shield, Check, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function LandingPage() {
  const stats = [
    { value: '10K+', label: 'Orders Completed' },
    { value: '4.9', label: 'Average Rating' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '50+', label: 'Countries Served' },
  ];

  const services = [
    { platform: 'Instagram', icon: 'ðŸ“¸', services: ['Followers', 'Likes', 'Views', 'Comments'] },
    { platform: 'TikTok', icon: 'ðŸŽµ', services: ['Followers', 'Likes', 'Views', 'Shares'] },
    { platform: 'YouTube', icon: 'â–¶ï¸', services: ['Subscribers', 'Views', 'Likes', 'Comments'] },
    { platform: 'Twitter', icon: 'ðŸ¦', services: ['Followers', 'Likes', 'Retweets'] },
    { platform: 'Facebook', icon: 'ðŸ‘', services: ['Likes', 'Followers'] },
    { platform: 'Telegram', icon: 'âœˆï¸', services: ['Members', 'Views', 'Reactions'] },
  ];

  const pricingPlans = [
    { name: 'Starter', price: '$29', features: ['10K Followers', '5K Likes', 'Basic Analytics'], cta: 'Get Started' },
    { name: 'Professional', price: '$99', features: ['50K Followers', '25K Likes', 'Advanced Analytics', 'Priority Support'], cta: 'Start Growing', popular: true },
    { name: 'Enterprise', price: 'Custom', features: ['Unlimited', 'White-label', 'Dedicated Account Manager'], cta: 'Contact Sales' },
  ];

  const testimonials = [
    { name: 'Alex Johnson', role: 'Influencer', content: 'Novexa helped me grow my Instagram following by 20K in just a month. The quality is amazing!', rating: 5 },
    { name: 'Sarah Lee', role: 'Brand Manager', content: 'We use Novexa for all our social media campaigns. Reliable, fast, and great support.', rating: 5 },
  ];

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden py-20 md:py-32">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background pointer-events-none" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
          <div className="container relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Shield size={16} />
                Trusted by 1000+ brands
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                Grow Your Social Media
                <span className="block text-primary">With Novexa Premium</span>
              </h1>
              <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
                Get real followers, likes, views, and more from the most trusted social media growth marketplace.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/register">
                    Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#services">View Services</Link>
                </Button>
              </div>
              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <motion.div key={stat.label} {...fadeInUp} className="text-center">
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="services" className="py-20 bg-muted/50">
          <div className="container">
            <motion.div {...fadeInUp} className="text-center mb-12">
              <h2 className="text-3xl font-bold">Our Services</h2>
              <p className="text-muted-foreground mt-2">Choose from a wide range of growth services for all major platforms</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, i) => (
                <motion.div
                  key={service.platform}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow"
                >
                  <div className="text-4xl mb-3">{service.icon}</div>
                  <h3 className="text-xl font-semibold">{service.platform}</h3>
                  <ul className="mt-4 space-y-1">
                    {service.services.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-muted-foreground">
                        <Check size={16} className="text-primary" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container">
            <motion.div {...fadeInUp} className="text-center mb-12">
              <h2 className="text-3xl font-bold">Simple Pricing</h2>
              <p className="text-muted-foreground mt-2">Choose the plan that fits your needs</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {pricingPlans.map((plan, i) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={'bg-card p-8 rounded-2xl border text-center ' + (plan.popular ? 'border-primary shadow-xl relative' : '')}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className="mt-4 text-4xl font-bold">{plan.price}</p>
                  <ul className="mt-6 space-y-2 text-left">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <Check size={16} className="text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-8 w-full" variant={plan.popular ? 'default' : 'outline'} asChild>
                    <Link href="/register">{plan.cta}</Link>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/50">
          <div className="container">
            <motion.div {...fadeInUp} className="text-center mb-12">
              <h2 className="text-3xl font-bold">What Our Clients Say</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {testimonials.map((t, i) => (
                <Card key={i} className="p-6">
                  <div className="flex items-center gap-2 text-primary">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mt-4 italic">"{t.content}"</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container text-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-3xl font-bold">Ready to Grow?</h2>
              <p className="mt-2 text-muted-foreground">Join thousands of satisfied customers and start growing today</p>
              <Button size="lg" className="mt-6" asChild>
                <Link href="/register">Start Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
