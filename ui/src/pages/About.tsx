import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Leaf,
  Target,
  Users,
  Award,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-moringa.jpg";

const About = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-20 lg:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-4"
            >
              Our Story
            </Badge>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Rooted in Passion,
              <span className="text-primary block">Growing with Purpose</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              From a small family farm to a trusted wellness brand, discover
              how Luna Herb is transforming lives through the power of nature's 
              finest offerings - from moringa and black seed oil to precious 
              essential oils like frankincense and myrrh.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl font-bold">The Beginning</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Luna Herb was founded in 2008 by Adem Nuru, a herbalist with a
                deep passion for natural healing. Growing up in a small village
                where herbal remedies were a way of life, Luna learned the
                ancient art of plant medicine from her grandmother.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                After years of studying modern nutritional science alongside
                traditional practices, Luna discovered the incredible power of 
                nature's bounty - from moringa's nutrient density to the 
                legendary healing properties of black seed oil, and the 
                therapeutic benefits of frankincense and myrrh. Today, Luna Herb 
                sources the finest organic ingredients from sustainable farms.
              </p>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-hero opacity-20 absolute inset-0 rotate-6" />
              <img
                src={heroImage}
                alt="Our Story"
                className="relative rounded-3xl shadow-hover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-4"
            >
              What Drives Us
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Our Mission & Values
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Our Mission",
                description:
                  "To make premium organic herbal wellness accessible to everyone, while supporting sustainable farming communities worldwide.",
              },
              {
                icon: Heart,
                title: "Quality First",
                description:
                  "Every product undergoes rigorous testing to ensure purity, potency, and safety. We never compromise on quality.",
              },
              {
                icon: Leaf,
                title: "Sustainability",
                description:
                  "We are committed to eco-friendly practices, from organic farming to recyclable packaging and carbon-neutral shipping.",
              },
              {
                icon: Users,
                title: "Community",
                description:
                  "We support the farmers and communities who grow our herbs, ensuring fair wages and sustainable livelihoods.",
              },
              {
                icon: Award,
                title: "Transparency",
                description:
                  "We believe you deserve to know exactly what's in your products and where it comes from. Full ingredient traceability.",
              },
              {
                icon: Globe,
                title: "Global Impact",
                description:
                  "Through every purchase, you help plant trees and support education programs in farming communities.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="card-nature group hover:shadow-hover transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <item.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-gradient-hero text-primary-foreground">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: "10,000+", label: "Happy Customers" },
              { number: "50+", label: "Products" },
              { number: "15", label: "Years of Excellence" },
              { number: "25+", label: "Countries Reached" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="font-display text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-primary-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <h2 className="font-display text-4xl font-bold mb-4">
            Experience the Luna Herb Difference
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Join our community of wellness enthusiasts and discover why
            thousands trust Luna Herb for their daily health needs with our 
            diverse range of premium organic moringa, black seed oil, and essential oils.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/products">
              <Button className="btn-hero">
                Shop Our Products
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/health-benefits">
              <Button
                variant="outline"
                className="px-8 py-4 rounded-full border-2"
              >
                Health Benefits
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
