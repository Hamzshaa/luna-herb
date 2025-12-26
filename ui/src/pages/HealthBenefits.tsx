import { Link } from 'react-router-dom';
import { ArrowRight, Check, Beaker, Heart, Brain, Shield, Zap, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import moringaPowder from '@/assets/moringa-powder.jpg';
import moringaTea from '@/assets/moringa-tea.jpg';
import moringaCapsules from '@/assets/moringa-capsules.jpg';

const benefits = [
  {
    icon: Shield,
    title: 'Immune Support',
    description: 'Moringa and Black Seed Oil are powerhouses for your immune system. Moringa provides 7x more Vitamin C than oranges, while Black Seed Oil contains thymoquinone, a potent compound for natural defense.',
    details: ['Moringa: 7x more Vitamin C than oranges', 'Black Seed Oil: Rich in thymoquinone', 'Synergistic immune support'],
    image: moringaCapsules,
  },
  {
    icon: Heart,
    title: 'Cellular Health',
    description: 'Frankincense oil, the "King of Oils", is renowned for supporting healthy cellular function. Combined with the antioxidant power of Myrrh, it provides comprehensive support for your body\'s longevity.',
    details: ['Frankincense: Supports cellular health', 'Myrrh: Powerful antioxidant properties', 'Ancient healing wisdom'],
    image: moringaTea,
  },
  {
    icon: Brain,
    title: 'Skin & Hair Vitality',
    description: 'Our Moringa Seed Oil and Antigray Hair Oil work together to nourish your external beauty from the roots. Rich in vitamins and minerals, they provide the building blocks for healthy hair and glowing skin.',
    details: ['Moringa Oil: Deep hydration for skin', 'Antigray Oil: Supports natural pigment', 'Nutrient-rich topical care'],
    image: moringaPowder,
  },
  {
    icon: Zap,
    title: 'Natural Energy',
    description: 'Moringa leaf and powder provide a natural, non-jittery energy boost. Packed with 90+ nutrients, it provides the essential fuel your body needs to perform at its best throughout the day.',
    details: ['90+ essential nutrients', 'Natural, sustained energy', 'Rich in iron and magnesium'],
    image: moringaCapsules,
  },
  {
    icon: Sun,
    title: 'Ayurvedic Wellness',
    description: 'Sesame oil is the traditional choice for Ayurvedic oil pulling and massage. It helps draw out impurities and nourishes the skin, promoting holistic wellness from within.',
    details: ['Traditional oil pulling choice', 'Rich in Vitamin E and antioxidants', 'Ideal for warming massage'],
    image: moringaTea,
  },
];

const researchHighlights = [
  {
    title: 'Moringa Antioxidant Power',
    source: 'Journal of Food Science and Technology, 2014',
    finding: 'Moringa leaves showed significantly higher antioxidant activity compared to common vegetables, protecting cells from oxidative stress.',
  },
  {
    title: 'Black Seed Oil Immunity',
    source: 'Phytotherapy Research, 2011',
    finding: 'Thymoquinone in Black Seed Oil has shown significant potential in supporting immune response and managing inflammation.',
  },
  {
    title: 'Frankincense & Cellular Health',
    source: 'Journal of Traditional and Complementary Medicine, 2017',
    finding: 'Frankincense oil has been studied for its ability to support healthy cellular function and its calming effects on the nervous system.',
  },
  {
    title: 'Sesame Oil for Oral Health',
    source: 'Journal of Indian Society of Periodontology, 2014',
    finding: 'Oil pulling with sesame oil was found to be as effective as chlorhexidine in reducing plaque-induced gingivitis.',
  },
];

const HealthBenefits = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 bg-gradient-hero text-primary-foreground">
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="bg-primary-foreground/20 text-primary-foreground border-0 mb-4">
              Science-Backed Benefits
            </Badge>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              The Power of
              <span className="block">Nature's Finest Herbs</span>
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Discover the remarkable health benefits of moringa, black seed oil, frankincense, 
              myrrh, and more - backed by traditional wisdom and modern scientific research.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <Badge variant="outline" className="text-primary border-primary/30 mb-4">
              Health Benefits
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Nature's Healing Power
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From moringa's incredible nutrient density to the legendary healing 
              properties of black seed oil, and the therapeutic benefits of 
              frankincense, myrrh, and sesame oil - discover how these powerful 
              natural offerings can transform your wellness.
            </p>
          </div>

          <div className="space-y-16">
            {benefits.map((benefit, i) => (
              <div 
                key={i}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  i % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`space-y-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <benefit.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-3xl font-bold">{benefit.title}</h3>
                  <p className="text-lg text-muted-foreground">{benefit.description}</p>
                  <ul className="space-y-3">
                    {benefit.details.map((detail, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Check className="w-4 h-4 text-primary" />
                        </div>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <img
                    src={benefit.image}
                    alt={benefit.title}
                    className="rounded-3xl shadow-hover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <Badge variant="outline" className="text-primary border-primary/30 mb-4">
              <Beaker className="w-4 h-4 mr-2" />
              Research
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Backed by Science
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Modern research continues to validate what traditional medicine has known for centuries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {researchHighlights.map((research, i) => (
              <div key={i} className="card-nature">
                <h3 className="font-display text-xl font-semibold mb-2">{research.title}</h3>
                <p className="text-muted-foreground mb-4">{research.finding}</p>
                <p className="text-sm text-primary font-medium">{research.source}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-primary/5 rounded-2xl border border-primary/20">
            <p className="text-sm text-muted-foreground text-center">
              <strong>Disclaimer:</strong> These statements have not been evaluated by the FDA. 
              Our products are not intended to diagnose, treat, cure, or prevent any disease. 
              Always consult your healthcare provider before starting any supplement regimen.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <h2 className="font-display text-4xl font-bold mb-4">
            Ready to Experience the Benefits?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Start your wellness journey with our premium organic herbal products - 
            from moringa and black seed oil to frankincense, myrrh, and more.
          </p>
          <Link to="/products">
            <Button className="btn-hero">
              Shop Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HealthBenefits;
