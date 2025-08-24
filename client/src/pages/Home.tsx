import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Star,
  Users,
  Shield,
  Clock,
  Plane,
  Hotel,
  MapPin,
  Award,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-beach.jpg";
import goaImage from "@/assets/goa.jpg";
import jaipurImage from "@/assets/jaipur.jpg";
import keralaImage from "@/assets/kerala.jpg";
import kashmirImage from "@/assets/kashmir.jpg";
import ladakhImage from "@/assets/ladakh.jpg";
import varanasiImage from "@/assets/varansi.jpg";
import andamanImage from "@/assets/andaman.jpg";

const Home = () => {
  const featuredDestinations = [
    {
      id: 1,
      name: "Goa, India",
      image: goaImage,
      price: "₹1,299",
      duration: "6 days",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Jaipur, Rajasthan",
      image: jaipurImage,
      price: "₹999",
      duration: "5 days",
      rating: 4.7,
    },
    {
      id: 3,
      name: "Kerala Backwaters",
      image: keralaImage,
      price: "₹1,599",
      duration: "6 days",
      rating: 4.9,
    },
    {
      id: 4,
      name: "Kashmir, India",
      image: kashmirImage,
      price: "₹1,899",
      duration: "7 days",
      rating: 5.0,
    },
  ];

  const services = [
    {
      icon: Plane,
      title: "Flight Booking",
      description:
        "Best deals on flights worldwide with flexible booking options.",
    },
    {
      icon: Hotel,
      title: "Hotel Booking",
      description:
        "Luxury accommodations and budget-friendly stays for every traveler.",
    },
    {
      icon: MapPin,
      title: "Tour Packages",
      description:
        "Curated experiences with local guides and unique adventures.",
    },
    {
      icon: Shield,
      title: "Travel Insurance",
      description:
        "Comprehensive coverage for peace of mind during your travels.",
    },
  ];

  const testimonials = [
    {
      name: "Mehak Kapoor",
      text: "Ladakh was breathtaking! Pangong Lake looked unreal, and riding through Khardung La was the adventure of a lifetime.",
      rating: 5,
    },
    {
      name: "Siddharth Gupta",
      text: "Varanasi was a spiritual journey for me. The Ganga Aarti at Dashashwamedh Ghat was truly soul-stirring.",
      rating: 5,
    },
    {
      name: "Priya Iyer",
      text: "Andaman islands were dreamy! Clear blue waters, coral reefs, and Radhanagar Beach made it a paradise escape.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center text-white overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 overlay-gradient" />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Where Your Travel Dreams Come True
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Discover amazing places with personalized travel experiences crafted
            just for you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="http://wa.me/+919588711596" target="_blank">
              <Button
                size="lg"
                className="hero-gradient shadow-hero text-lg px-8 py-3"
              >
                Book Your Dream Trip Today
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Featured Destinations</h2>
            <p className="text-xl text-muted-foreground">
              Discover our most popular travel experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredDestinations.map((destination) => (
              <Card
                key={destination.id}
                className="hover-lift border-0 shadow-soft overflow-hidden"
              >
                <div className="relative h-48">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">
                      {destination.rating}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    {destination.name}
                  </h3>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-primary">
                      {destination.price}
                    </span>
                    <span className="text-muted-foreground">
                      {destination.duration}
                    </span>
                  </div>
                  <Link to={`/destinations/${destination.id}`}>
                    <Button className="w-full">View Details</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/destinations">
              <Button variant="outline" size="lg">
                View All Destinations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground">
              Everything you need for the perfect trip
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="text-center hover-lift card-gradient border-0"
              >
                <CardContent className="p-8">
                  <service.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" className="hero-gradient">
                Explore All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Travelers Say</h2>
            <p className="text-xl text-muted-foreground">
              Real experiences from real adventurers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-lift border-0 shadow-soft">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 text-yellow-500 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "{testimonial.text}"
                  </p>
                  <p className="font-semibold">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Award className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl mb-8 ">
            Join thousands of satisfied travelers who trust Explore Easy with
            their dream vacations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="http://wa.me/+919588711596"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                size="lg"
                className="border-white text-black hover:bg-white hover:text-primary text-lg px-8 py-3"
              >
                Get Free Consultation
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
