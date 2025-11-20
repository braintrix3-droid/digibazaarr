import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Shield, Zap, DollarSign, Star, TrendingUp, Users, CheckCircle2, Quote } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import BrandCarousel from "@/components/ProductCarousel";
import { products } from "@/data/products";
import heroImage from "@/assets/hero-bg.jpg";
import AnimatedBackground from "@/components/AnimatedBackground";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Index() {
  const navigate = useNavigate();
  const location = useLocation();
  const hideNavbar = location.pathname.startsWith("/auth");

  const featuredProducts = products.slice(0, 35);

  const stats = [
    { icon: Users, value: "3500+", label: "Active Users" },
    { icon: Star, value: "4.9/5", label: "User Rating" },
    { icon: TrendingUp, value: "40+", label: "Premium Private Tools" },
    { icon: Shield, value: "99.9%", label: "Uptime Guarantee" },
  ];

  const benefits = [
    {
      icon: DollarSign,
      title: "Affordable Pricing",
      description: "Our unique group buying model lets you access premium SEO and marketing tools at a fraction of the original cost. Save up to 90% on enterprise-level subscriptions."
    },
    {
      icon: Zap,
      title: "Instant Access",
      description: "No waiting, no delays. Get immediate access to 100+ premium tools including Ahrefs, Semrush, Canva Pro, and Grammarly within minutes of signup."
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "99.9% uptime guarantee with secure transactions. All tools are tested, verified, and monitored 24/7 by our expert team to ensure uninterrupted service."
    }
  ];

  const howItWorksSteps = [
    {
      icon: Users,
      title: "Choose Your Plan",
      description: "Browse 100+ premium SEO and marketing tools. Select private/shared access for maximum savings or private access for dedicated use.",
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "Complete payment through our secure checkout. Multiple payment options including UPI, cards, and net banking available.",
    },
    {
      icon: CheckCircle2,
      title: "Instant Access",
      description: "Get credentials within 3 minutes. Login to your unified dashboard and start using all tools immediately. 24/7 support included.",
    }
  ];

  const pricingPlans = [
    {
      id: 'shared-access',
      name: "Shared Access",
      price: "₹99",
      priceValue: 99,
      period: "/month",
      description: "Perfect for individuals and freelancers",
      features: [
        "Access to 100+ Premium Tools",
        "Ahrefs, Semrush, Moz & More",
        "Canva Pro, Envato Elements",
        "Grammarly Premium Access",
        "Shared Login (Browser Method)",
        "Email Support",
        "99% Uptime Guarantee"
      ],
      popular: false
    },
    {
      id: 'private-access',
      name: "Private Access",
      price: "₹999",
      priceValue: 999,
      period: "/month",
      description: "For agencies and power users who need dedicated access",
      features: [
        "Private Account Access",
        "All 100+ Premium Tools",
        "Dedicated Credentials",
        "Your Own Data & Reports",
        "Maximum Privacy & Security",
        "Priority 24/7 WhatsApp Support",
        "6-Hour Response Time",
        "99.9% Uptime Guarantee",
        "Custom Integrations Available"
      ],
      popular: true
    }
  ];

  const handlePlanSelection = (plan: any) => {
    navigate('/store');
  };

  const testimonials = [
    {
      quote: "After being disappointed by countless providers, I finally found DigiBazaar. Lightning-fast access to Ahrefs and Semrush, stable connections, and amazing support.",
      author: "Priya Sharma",
      role: "SEO Consultant",
      rating: 5,
    },
    {
      quote: "Instant access to Canva Pro and Grammarly Premium at amazing prices. Best part? No downtime!",
      author: "Rahul Verma",
      role: "Digital Marketer",
      rating: 5,
    },
    {
      quote: "Affordable access for my entire team — uptime is amazing and support is fast! Highly recommended.",
      author: "Anjali Patel",
      role: "Agency Owner",
      rating: 5,
    }
  ];

  const faqs = [
    {
      question: "What is group buy SEO tools?",
      answer: "Group buy lets multiple users share access to premium tools at lower cost. DigiBazaar gives instant shared & private access."
    },
    {
      question: "Which tools are included?",
      answer: "Ahrefs, Semrush, Canva Pro, Grammarly, Jasper, ChatGPT, Runway — 100+ tools."
    },
    {
      question: "Is group buy safe?",
      answer: "Yes — fully secure, encrypted payments & 99.9% uptime guarantee."
    },
    {
      question: "How fast will I get access?",
      answer: "Instant — within 3 minutes after payment."
    }
  ];

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      {!hideNavbar && <Navbar />}
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background" />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
              ⚡ Trusted by 3,500+ Professionals in India
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight">
              Unlock Premium AI & Creative Tools — <span className="bg-clip-text text-transparent bg-gradient-hero">For 95% Less!</span>
            </h1>
            


            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Get instant access to 55+ premium AI, SEO, and productivity tools — from
              <strong className="bg-clip-text text-transparent bg-gradient-hero #00E0FF font-ultrabold">
                {" "}Runway, ElevenLabs, Adobe Creative Cloud, ChatGPT, Google Veo 3{" "}
              </strong>
              and more — at an unbeatable price.
              All in one private dashboard. One login. One unbeatable price.
            </p>


            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/store">
                <Button size="lg" className="bg-gradient-cta hover:shadow-glow-cta transition-all text-lg px-8">
                  Get Lifetime Access
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/store">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  See Plans & Pricing
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <stat.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Choose <span className="text-primary">DigiBazaar</span> for Private AI Tools & Premium Software Access?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Finally, a group buy as well as private tools buying platform that truly delivers — premium tools, instant access, and a sleek dashboard built for real creators. 
              Join thousands of marketers, agencies, and professionals who trust DigiBazaar to power their productivity every day.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-gradient-hero rounded-xl flex items-center justify-center mb-6">
                  <benefit.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-orb-blue rounded-full blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-orb-purple rounded-full blur-3xl opacity-20 animate-float-delayed" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-cta">How it works</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Get started with DigiBazaar in three simple steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {howItWorksSteps.map((step, index) => (
              <div
                key={index}
                className="relative group animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Connection Line */}
                {index < howItWorksSteps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary to-cta opacity-30" />
                )}
                
                <div className="glass-card p-8 rounded-2xl hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
                  {/* Icon Container with animated gradient border */}
                  <div className="relative mb-6 mx-auto w-24 h-24 flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-cta rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse-glow" />
                    <div className="relative w-20 h-20 bg-gradient-hero rounded-xl flex items-center justify-center">
                      {/* Replace step.icon with <img src={step.iconImage} /> when you add your images */}
                      <step.icon className="h-10 w-10 text-white" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-center bg-clip-text text-transparent bg-gradient-cta">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-center">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tutorial Video Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background glow orbs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-orb-blue rounded-full blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-orb-purple rounded-full blur-3xl opacity-20 animate-float-delayed" />
      
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-10 glass-card rounded-3xl p-8 md:p-12 backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl">
            
            {/* Left Side - Text */}
            <div className="flex-1 space-y-4 text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-cta">
                Watch How to Get Access
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Learn step-by-step how to activate your <span className="text-primary font-semibold">DigiBazaar</span> account 
                and start using all premium tools instantly. 
                This quick guide walks you through <span className="text-cta font-semibold">purchase, login, and access setup </span> 
                in under 2 minutes.
              </p>
              <div className="pt-4">
                <Button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="bg-gradient-cta hover:shadow-glow-cta transition-all text-white"
                >
                  Get Started Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
      
            {/* Right Side - Video */}
            <div className="flex-1 w-full">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black/30 backdrop-blur-lg shadow-lg">
                <iframe
                  className="absolute inset-0 w-full h-full rounded-2xl"
                  src="https://youtu.be/hceNBCnOx44?si=OPBMWgbC_d4RK8sn"
                  title="How to Get Access - DigiBazaar Tutorial"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Auto-Scrolling Product Carousel */}
      <section className="py-10 overflow-hidden bg-muted/20">
        <BrandCarousel />
      </section>

      {/* Featured Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2">Premium SEO & Marketing Tools</h2>
              <p className="text-muted-foreground">Access the best SEO tools India has to offer - Ahrefs, Semrush, Canva, Grammarly & more</p>
            </div>
            <Link to="/store">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-dark opacity-50" />
        <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-orb-orange rounded-full blur-3xl opacity-20 animate-float" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-cta">Affordable Plans for Everyone</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Choose between private or shared access based on your needs. Get access to 100+ premium tools at a fraction of the original cost. No long-term contracts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative glass-card p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 animate-scale-in ${
                  plan.popular ? 'border-2 border-cta shadow-glow-cta' : 'border border-glass-border'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-cta text-white border-0 px-6 py-1">
                      MOST POPULAR
                    </Badge>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-hero">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground ml-2">{plan.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-cta flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${plan.popular ? 'bg-gradient-cta hover:shadow-glow-cta' : 'bg-gradient-hero hover:shadow-glow'}`}
                  size="lg"
                  onClick={() => handlePlanSelection(plan)}
                >
                  Buy Now
                </Button>

                {plan.popular && (
                  <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-glass-border">
                    <div className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-cta" />
                      <span className="text-xs text-muted-foreground">SSL Certified</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-cta" />
                      <span className="text-xs text-muted-foreground">100% Compliant</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/20 relative overflow-hidden">
        <div className="absolute top-40 left-20 w-96 h-96 bg-gradient-orb-blue rounded-full blur-3xl opacity-10 animate-float-delayed" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-cta">Loved by creators and teams</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              See what our users are saying about their experience with DigiBazaar.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="glass-card p-8 rounded-2xl hover:shadow-glow transition-all duration-300 hover:-translate-y-2 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Quote className="h-10 w-10 text-cta mb-4 opacity-50" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-cta text-cta" />
                  ))}
                </div>

                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center gap-3">
                  {/* Replace with: <img src={testimonial.avatar} className="w-12 h-12 rounded-full object-cover" /> */}
                  <div className="w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-orb-purple rounded-full blur-3xl opacity-20 animate-float" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-cta">Frequently asked questions</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Got questions? We've got answers. If you can't find what you're looking for, feel free to reach out to our support team.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="glass-card border border-glass-border rounded-xl px-6 animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <AccordionTrigger className="text-left hover:text-cta transition-colors text-lg font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-orb-blue opacity-20 animate-pulse-glow" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-3xl mx-auto animate-scale-in">
            <Badge className="bg-white/10 text-white border-white/20 mb-6">
              🚀 Ready to transform your workflow?
            </Badge>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Your Ultimate Destination for Premium Private Tools at Unbeatable Prices
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
              Join 3,500+ professionals, marketers, and agencies in India who trust DigiBazaar for affordable access to enterprise-level SEO and marketing tools
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Link to="/store">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all text-lg px-8">
                  Get Started Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 text-lg px-8">
                  Talk to sales
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cta" />
                Ease to Start
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cta" />
                No Cracked Softwares
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cta" />
                24/7 Chat Support
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

