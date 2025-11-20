import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Target, Users, Award, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To democratize access to premium AI tools and services, making cutting-edge technology accessible to businesses of all sizes."
    },
    {
      icon: Users,
      title: "Customer First",
      description: "We curate only the best tools and services, ensuring quality and value for every product in our marketplace."
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "Every product is personally tested and verified by our team before being featured in our store."
    },
    {
      icon: TrendingUp,
      title: "Growth Focused",
      description: "We partner with innovative companies to bring you the latest and most effective tools to grow your business."
    }
  ];

  const team = [
    {
      name: "Expert Curation",
      role: "Product Selection",
      description: "We personally test every tool"
    },
    {
      name: "Best Prices",
      role: "Exclusive Deals",
      description: "Negotiated discounts for our users"
    },
    {
      name: "Support",
      role: "24/7 Assistance",
      description: "Always here to help you succeed"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              About <span className="bg-clip-text text-transparent bg-gradient-brand">DigiBazaar</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We're passionate about empowering businesses with the best digital tools and AI services. 
              Our mission is to make premium technology accessible to everyone.
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-20">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">3500+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">40+</div>
              <div className="text-muted-foreground">Premium Private Tools</div>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Satisfaction Rate</div>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Support Available</div>
            </Card>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">
              Our Core Values
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="p-6 hover:shadow-lg transition-all hover:border-primary/50"
                >
                  <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* What We Do */}
          <div className="mb-20">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">
                What We Do
              </h2>
              <div className="space-y-6">
                <Card className="p-8">
                  <h3 className="text-xl font-semibold mb-3">🔍 Curate the Best</h3>
                  <p className="text-muted-foreground">
                    We spend countless hours researching, testing, and evaluating AI tools and digital services. 
                    Only the best make it to our marketplace.
                  </p>
                </Card>
                <Card className="p-8">
                  <h3 className="text-xl font-semibold mb-3">💰 Negotiate Deals</h3>
                  <p className="text-muted-foreground">
                    Through our partnerships, we secure exclusive discounts and offers that you won't find anywhere else.
                  </p>
                </Card>
                <Card className="p-8">
                  <h3 className="text-xl font-semibold mb-3">🤝 Support Your Success</h3>
                  <p className="text-muted-foreground">
                    We're not just a marketplace - we're your partner in growth. Our team is always available to help you choose the right tools.
                  </p>
                </Card>
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Choose Us
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {team.map((item, index) => (
                <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                  <div className="text-primary font-medium mb-3">{item.role}</div>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Card className="p-12 text-center bg-gradient-dark text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses already using our curated selection of premium tools
            </p>
            <Link to="/store">
              <Button size="lg" className="bg-gradient-cta hover:shadow-glow-cta transition-all">
                Browse Products
              </Button>
            </Link>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
