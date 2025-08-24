import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plane, Hotel, MapPin, Shield, Clock, Star, Users, Globe, HeartHandshake, Award } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: Plane,
      title: 'Flight Booking',
      description: 'Find the best flight deals worldwide with our extensive airline partnerships and flexible booking options.',
      features: [
        'Best price guarantee',
        'Flexible date changes',
        '24/7 support',
        'Seat selection included',
        'Multi-city bookings',
      ],
      pricing: 'Free booking service',
     
    },
    {
      icon: Hotel,
      title: 'Hotel Booking',
      description: 'From luxury resorts to budget-friendly accommodations, we have the perfect stay for every traveler.',
      features: [
        'Over 1M properties worldwide',
        'Real guest reviews',
        'Free cancellation',
        'Price match guarantee',
        'Exclusive member rates',
      ],
      pricing: 'From ₹50/night',
      popular: true,
    },
    {
      icon: MapPin,
      title: 'Tour Packages',
      description: 'Expertly crafted tour packages with local guides, unique experiences, and seamless logistics.',
      features: [
        'Local expert guides',
        'Small group sizes',
        'Cultural immersion',
        'All-inclusive options',
        'Custom itineraries',
      ],
      pricing: 'From ₹1,999',
      popular: false,
    },
    {
      icon: Shield,
      title: 'Travel Insurance',
      description: 'Comprehensive travel protection for peace of mind during your adventures around the world.',
      features: [
        'Medical coverage',
        'Trip cancellation',
        'Baggage protection',
        'Emergency evacuation',
        '24/7 assistance',
      ],
      pricing: 'From ₹29',
      popular: false,
    },
    {
      icon: Globe,
      title: 'Custom Travel Planning',
      description: 'Personalized travel experiences designed around your preferences, budget, and travel style.',
      features: [
        'Personal travel consultant',
        'Tailored itineraries',
        'Exclusive experiences',
        'VIP treatment',
        'Concierge support',
      ],
      pricing: 'From ₹299',
      popular: true,
    },
    {
      icon: HeartHandshake,
      title: 'Group Travel',
      description: 'Special group rates and customized experiences for corporate events, weddings, and family reunions.',
      features: [
        'Group discounts',
        'Dedicated coordinator',
        'Custom activities',
        'Flexible payment terms',
        'Special occasion planning',
      ],
      pricing: 'Custom quote',
      popular: false,
    },
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: 'Award-Winning Service',
      description: 'Recognized as the top travel agency for customer satisfaction three years running.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our travel specialists have visited every destination we recommend personally.',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock assistance whenever and wherever you need help during your travels.',
    },
    {
      icon: Star,
      title: 'Best Price Guarantee',
      description: 'We match any competitor price and often beat it with our exclusive partner deals.',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-20">
        {/* Header */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-5xl font-bold mb-4">Our Services</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive travel solutions designed to make your journey seamless, memorable, and worry-free
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className={`hover-lift border-0 shadow-soft relative ${service.popular ? 'ring-2 ring-primary' : ''}`}>
                  {service.popular && (
                    <Badge className="absolute -top-3 left-6 bg-primary text-white">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-primary rounded-full" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="pt-4 border-t">
                      <div className="text-center mb-4">
                        <span className="text-2xl font-bold text-primary">{service.pricing}</span>
                      </div>
                      
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Why Choose Explore Easy?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We go above and beyond to ensure your travel experience exceeds expectations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyChooseUs.map((reason, index) => (
                <Card key={index} className="text-center hover-lift border-0 shadow-soft">
                  <CardContent className="p-8">
                    <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                      <reason.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{reason.title}</h3>
                    <p className="text-muted-foreground text-sm">{reason.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-xl text-muted-foreground">
                Simple steps to your perfect vacation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: 1, title: 'Tell Us Your Dreams', description: 'Share your travel preferences, budget, and dream destinations with our experts.' },
                { step: 2, title: 'Get Custom Recommendations', description: 'Receive personalized itineraries and recommendations tailored to your needs.' },
                { step: 3, title: 'Book with Confidence', description: 'Secure your bookings with our best price guarantee and flexible terms.' },
                { step: 4, title: 'Travel & Enjoy', description: 'Enjoy your trip with 24/7 support and local assistance whenever needed.' },
              ].map((process, index) => (
                <div key={index} className="text-center">
                  <div className="mx-auto mb-4 w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold">
                    {process.step}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{process.title}</h3>
                  <p className="text-muted-foreground text-sm">{process.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 hero-gradient text-white">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-xl mb-8 ">
              Let our travel experts create the perfect experience for you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="http://wa.me/+919588711596" target='_blank'><Button size="lg" className="bg-green-400 hover:bg-green-600 text-lg px-8 py-3">
              Book a free Consultation
            </Button></a>
              <Link to="/destinations">
                <Button variant="outline" size="lg" className=" text-black hover:bg-white hover:text-primary text-lg px-8 py-3">
                  Browse Destinations
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Services;