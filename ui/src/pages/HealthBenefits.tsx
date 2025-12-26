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
    description: 'Moringa and turmeric work together to strengthen your body\'s natural defenses. Moringa provides 7x more Vitamin C than oranges, while turmeric offers powerful immune-boosting compounds.',
    details: ['Moringa: 7x more Vitamin C than oranges', 'Turmeric: Curcumin supports immune function', 'Powerful antioxidant properties'],
    image: moringaCapsules,
  },
  {
    icon: Heart,
    title: 'Heart Health',
    description: 'Turmeric\'s curcumin and moringa\'s heart-healthy nutrients work together to support cardiovascular function and maintain healthy cholesterol levels.',
    details: ['Turmeric: Anti-inflammatory for heart health', 'Moringa: Supports healthy blood pressure', 'Rich in heart-protective nutrients'],
    image: moringaTea,
  },
  {
    icon: Brain,
    title: 'Cognitive Function',
    description: 'Moringa\'s neuroprotective compounds and turmeric\'s brain-boosting properties support memory, focus, and mental clarity.',
    details: ['Moringa: Enhanced mental focus', 'Turmeric: Neuroprotective benefits', 'Supports memory function'],
    image: moringaPowder,
  },
  {
    icon: Zap,
    title: 'Digestive Wellness',
    description: 'Ginger and dandelion root work in harmony to support healthy digestion, reduce bloating, and promote gut health naturally.',
    details: ['Ginger: Soothes digestive discomfort', 'Dandelion: Supports liver function', 'Natural digestive aid'],
    image: moringaCapsules,
  },
  {
    icon: Sun,
    title: 'Natural Detox',
    description: 'Dandelion root and ginger support your body\'s natural detoxification processes, helping to cleanse and rejuvenate from within.',
    details: ['Dandelion: Liver cleansing properties', 'Ginger: Promotes healthy circulation', 'Natural detoxification support'],
    image: moringaTea,
  },
  {
    icon: Beaker,
    title: 'Nutrient Powerhouse',
    description: 'Moringa is one of the most nutrient-dense plants on Earth, while turmeric, ginger, and dandelion add their unique nutritional profiles for comprehensive wellness.',
    details: ['Moringa: 90+ nutrients and 46 antioxidants', 'Complete protein source', 'Rich mineral content from multiple herbs'],
    image: moringaPowder,
  },
];

const researchHighlights = [
  {
    title: 'Turmeric & Anti-Inflammation',
    source: 'Journal of Clinical Medicine, 2017',
    finding: 'Curcumin in turmeric has shown significant anti-inflammatory effects, supporting joint health and reducing inflammation markers.',
  },
  {
    title: 'Moringa Antioxidant Power',
    source: 'Journal of Food Science and Technology, 2014',
    finding: 'Moringa leaves showed significantly higher antioxidant activity compared to common vegetables, protecting cells from oxidative stress.',
  },
  {
    title: 'Ginger Digestive Support',
    source: 'World Journal of Gastroenterology, 2014',
    finding: 'Ginger has been shown to support healthy digestion, reduce nausea, and promote gastrointestinal comfort.',
  },
  {
    title: 'Dandelion Liver Health',
    source: 'Journal of Medicinal Food, 2010',
    finding: 'Dandelion root supports liver function and natural detoxification processes, helping maintain healthy liver enzymes.',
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
              Discover the remarkable health benefits of moringa, turmeric, ginger, 
              dandelion, and more - backed by traditional wisdom and modern scientific research.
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
              From moringa's incredible nutrient density to turmeric's anti-inflammatory 
              properties, ginger's digestive support, and dandelion's detox benefits - 
              discover how these powerful herbs can transform your wellness.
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
            from moringa and turmeric to ginger, dandelion, and more.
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
