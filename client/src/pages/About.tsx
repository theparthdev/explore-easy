import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Globe, Award, Heart, MapPin, Calendar, Star, Shield } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import teamImage from '@/assets/team-photo.jpg';

const About = () => {
  const stats = [
    { icon: Users, number: '50,000+', label: 'Happy Travelers' },
    { icon: Globe, number: '120+', label: 'Countries Covered' },
    { icon: Award, number: '15+', label: 'Industry Awards' },
    { icon: Calendar, number: '10+', label: 'Years Experience' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Passion for Travel',
      description: 'We live and breathe travel. Our team consists of passionate explorers who have experienced the destinations we recommend firsthand.',
    },
    {
      icon: Star,
      title: 'Excellence in Service',
      description: 'We strive for perfection in every interaction, ensuring each client receives personalized attention and exceptional service quality.',
    },
    {
      icon: Shield,
      title: 'Trust & Reliability',
      description: 'Built on trust, we provide transparent pricing, honest recommendations, and reliable support throughout your journey.',
    },
    {
      icon: Globe,
      title: 'Global Expertise',
      description: 'Our worldwide network of local partners and destination experts ensures authentic experiences and insider knowledge.',
    },
  ];

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      experience: '15 years in travel industry',
      specialty: 'Luxury & Adventure Travel',
      description: 'Former flight attendant turned entrepreneur, Sarah founded Explore Easy with a vision to make extraordinary travel accessible to everyone.',
    },
    {
      name: 'Michael Chen',
      role: 'Head of Operations',
      experience: '12 years in hospitality',
      specialty: 'Group Travel & Logistics',
      description: 'Michael ensures every trip runs smoothly, coordinating with our global network of partners to deliver seamless experiences.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Senior Travel Consultant',
      experience: '10 years in travel planning',
      specialty: 'Cultural & Educational Tours',
      description: 'Emily specializes in creating immersive cultural experiences that connect travelers with local communities and traditions.',
    },
    {
      name: 'David Thompson',
      role: 'Customer Experience Manager',
      experience: '8 years in customer service',
      specialty: 'Client Relations & Support',
      description: 'David leads our customer service team, ensuring every client receives the attention and support they deserve.',
    },
  ];

  const milestones = [
    { year: '2014', event: 'Explore Easy founded with a mission to simplify travel planning' },
    { year: '2016', event: 'Reached 1,000 satisfied customers and expanded to Asian destinations' },
    { year: '2018', event: 'Won "Best Travel Agency" award and launched luxury travel services' },
    { year: '2020', event: 'Adapted to global changes, introduced virtual consultations' },
    { year: '2022', event: 'Celebrated 25,000 happy travelers and expanded to 120 countries' },
    { year: '2024', event: 'Launched sustainable travel initiatives and reached 50,000 customers' },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-20">
        {/* Header */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-5xl font-bold mb-4">About Explore Easy</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Your trusted partner in creating unforgettable travel experiences since 2014
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Founded in 2014 by Sarah Johnson, a former flight attendant with an insatiable wanderlust, 
                    Explore Easy began as a dream to make extraordinary travel accessible to everyone. After years 
                    of witnessing travelers struggle with complex booking processes and impersonal service, Sarah 
                    envisioned a travel agency that would prioritize personal connections and authentic experiences.
                  </p>
                  <p>
                    What started as a small operation in a home office has grown into a globally recognized travel 
                    agency, serving over 50,000 happy travelers across 120 countries. Our success stems from our 
                    unwavering commitment to understanding each client's unique travel dreams and turning them into reality.
                  </p>
                  <p>
                    Today, we're proud to be more than just a booking service – we're your travel companions, 
                    cultural ambassadors, and the architects of your most cherished memories.
                  </p>
                </div>
              </div>
              
              <div className="relative">
                <img
                  src={teamImage}
                  alt="Our team"
                  className="rounded-lg shadow-travel w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 hero-gradient text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="h-12 w-12 mx-auto mb-4 text-primary-light" />
                  <div className="text-4xl font-bold mb-2">{stat.number}</div>
                  <div className="text-primary-light">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="hover-lift border-0 shadow-soft">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-primary/10 rounded-full">
                        <value.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                        <p className="text-muted-foreground">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

     

        {/* Mission Statement */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
            <blockquote className="text-xl text-muted-foreground italic leading-relaxed">
            "At Explore Easy, our mission is to make every journey unforgettable by providing thoughtfully curated travel experiences that combine adventure, culture, and comfort. Founded by Parth, a passionate student of PIET, during his summer internship at DNK Media, we are committed to helping travelers explore the world effortlessly, creating memories that last a lifetime. We aim to deliver exceptional service, personalized itineraries, and seamless travel planning for every destination."
            </blockquote>
            <div className="mt-8">
              <cite className="text-primary font-semibold">- Parth, Founder & CEO</cite>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 hero-gradient text-white">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-4">Ready to Join Our Travel Family?</h2>
            <p className="text-xl mb-8 ">
              Become part of our community of happy travelers exploring the world with confidence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button  size="lg" className="text-lg px-8 py-3 bg-green-400 hover:bg-green-600">
                  Get Started Today
                </Button>
              </Link>
              <Link to="/destinations">
                <Button variant="outline" size="lg" className="border-white text-black hover:bg-white hover:text-primary text-lg px-8 py-3">
                  Explore Destinations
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

export default About;