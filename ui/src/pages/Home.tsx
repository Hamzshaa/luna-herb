import { Link } from "react-router-dom";
import {
  ArrowRight,
  Leaf,
  Shield,
  Truck,
  Award,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProductCard } from "@/components/products/ProductCard";
import { products, testimonials, faqs } from "@/data/products";
import heroImage from "@/assets/hero-moringa.jpg";

const Home = () => {
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
        </div>

        <div className="container-custom relative z-10 py-20">
          <div className="max-w-2xl space-y-6 animate-fade-up">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
              <Leaf className="w-4 h-4 mr-2" />
              100% Organic & Natural
            </Badge>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Nature's Gift for
              <span className="text-gradient block">Vibrant Health</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-xl">
              Discover the power of nature's finest offerings - from moringa and 
              black seed oil to frankincense and myrrh. Handcrafted with care, 
              sourced sustainably for your wellness journey.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/products">
                <Button className="btn-hero text-lg">
                  Shop Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  variant="outline"
                  className="px-8 py-4 rounded-full text-lg border-2"
                >
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 pt-8">
              {[
                { icon: Shield, text: "100% Organic" },
                { icon: Truck, text: "Shipping Available" },
                { icon: Award, text: "Quality Tested" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  <item.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-primary" />
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge
                variant="outline"
                className="text-primary border-primary/30"
              >
                About Luna Herb
              </Badge>
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Rooted in Nature,
                <span className="text-primary block">Crafted with Care</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Luna Herb, we believe in the healing power of nature. Our
                journey began with a simple mission: to bring the finest organic
                offerings - from moringa and black seed oil to frankincense, 
                myrrh, and more - directly from sustainable farms to your doorstep.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every product is carefully selected and tested to ensure the
                highest quality. We work directly with farmers who share our
                commitment to organic practices and environmental stewardship, 
                bringing you a diverse range of nature's most powerful offerings.
              </p>
              <Link to="/about">
                <Button className="btn-golden">
                  Our Story
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { number: "10K+", label: "Happy Customers" },
                { number: "50+", label: "Products" },
                { number: "15+", label: "Years Experience" },
                { number: "100%", label: "Organic Certified" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="card-nature text-center"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="font-display text-4xl font-bold text-primary mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-4"
            >
              Featured Products
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Our Bestsellers
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our most loved products, from premium moringa and black 
              seed oil to specialized hair care and ancient essential oils.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, i) => (
              <div
                key={product.id}
                style={{ animationDelay: `${i * 100}ms` }}
                className="animate-fade-up"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products">
              <Button className="btn-hero">
                View All Products
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-primary/5">
        <div className="container-custom">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-4"
            >
              Testimonials
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, i) => (
              <div
                key={testimonial.id}
                className="card-nature"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground italic">
                  "{testimonial.content}"
                </p>
                <div className="flex gap-1 mt-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-accent">
                      ★
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-primary border-primary/30 mb-4"
            >
              FAQ
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Common Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="card-nature border-none"
              >
                <AccordionTrigger className="text-left font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-hero text-primary-foreground">
        <div className="container-custom text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Start Your Wellness Journey Today
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Join thousands of happy customers who have discovered the power of
            organic herbal wellness.
          </p>
          <Link to="/products">
            <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-4 rounded-full text-lg font-semibold">
              Shop Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
