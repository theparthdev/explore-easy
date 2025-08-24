import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Star, Clock, Users, MapPin } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import goaImage from '@/assets/goa.jpg'
import jaipurImage from '@/assets/jaipur.jpg'
import keralaImage from '@/assets/kerala.jpg'
import kashmirImage from '@/assets/kashmir.jpg'
import ladakhImage from '@/assets/ladakh.jpg'
import varanasiImage from '@/assets/varansi.jpg'
import andamanImage from '@/assets/andaman.jpg'


const Destinations = () => {
  const [sortBy, setSortBy] = useState('popular');
  const [filterBy, setFilterBy] = useState('all');

  const destinations = [{
  id: 1,
  name: 'Goa, India',
  image: goaImage,
  price: 1299,
  duration: '6 days',
  rating: 4.8,
  continent: 'asia',
  description: 'Golden beaches, vibrant nightlife, and Portuguese heritage.',
  highlights: ['Calangute Beach', 'Baga Beach', 'Dudhsagar Waterfalls'],
},
{
  id: 2,
  name: 'Jaipur, Rajasthan',
  image: jaipurImage,
  price: 999,
  duration: '5 days',
  rating: 4.7,
  continent: 'asia',
  description: 'Royal palaces, majestic forts, and colorful bazaars.',
  highlights: ['Amber Fort', 'Hawa Mahal', 'City Palace'],
},
{
  id: 3,
  name: 'Kerala Backwaters',
  image: keralaImage,
  price: 1599,
  duration: '6 days',
  rating: 4.9,
  continent: 'asia',
  description: 'Lush green landscapes, houseboats, and serene backwaters.',
  highlights: ['Alleppey Houseboat', 'Munnar Tea Gardens', 'Periyar Wildlife'],
},
{
  id: 4,
  name: 'Kashmir, India',
  image: kashmirImage,
  price: 1899,
  duration: '7 days',
  rating: 5.0,
  continent: 'asia',
  description: 'Snow-capped mountains, lakes, and breathtaking valleys.',
  highlights: ['Dal Lake', 'Gulmarg', 'Pahalgam'],
},
{
  id: 5,
  name: 'Ladakh, India',
  image: ladakhImage,
  price: 2199,
  duration: '7 days',
  rating: 4.9,
  continent: 'asia',
  description: 'High-altitude desert with monasteries and pristine lakes.',
  highlights: ['Pangong Lake', 'Nubra Valley', 'Leh Palace'],
},
{
  id: 6,
  name: 'Varanasi, Uttar Pradesh',
  image: varanasiImage,
  price: 899,
  duration: '4 days',
  rating: 4.6,
  continent: 'asia',
  description: 'Spiritual capital of India with temples and holy ghats.',
  highlights: ['Ganga Aarti', 'Kashi Vishwanath Temple', 'Sarnath'],
},
{
  id: 7,
  name: 'Andaman Islands',
  image: andamanImage,
  price: 1799,
  duration: '6 days',
  rating: 4.8,
  continent: 'asia',
  description: 'Pristine beaches, coral reefs, and thrilling water sports.',
  highlights: ['Havelock Island', 'Radhanagar Beach', 'Cellular Jail'],
},
]

  const filteredDestinations = destinations.filter(dest => {
    if (filterBy === 'all') return true;
    if (filterBy === 'budget' && dest.price < 3000) return true;
    if (filterBy === 'luxury' && dest.price >= 4000) return true;
    if (filterBy === 'europe' && dest.continent === 'europe') return true;
    if (filterBy === 'asia' && dest.continent === 'asia') return true;
    if (filterBy === 'south america' && dest.continent === 'south america') return true;
    return false;
  });

  const sortedDestinations = [...filteredDestinations].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // popular (default order)
  });

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-20">
        {/* Header */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-5xl font-bold mb-4">Explore Destinations</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Discover breathtaking destinations around the world with our carefully curated travel experiences
              </p>
            </div>
          </div>
        </section>

        {/* Filters and Sort */}
        <section className="py-8 bg-background border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
              <div className="flex flex-wrap gap-4">
                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Destinations</SelectItem>
                    <SelectItem value="budget">Budget Friendly</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                    <SelectItem value="europe">Goa</SelectItem>
                    <SelectItem value="asia">Jaipur</SelectItem>
                    <SelectItem value="south america">Kashmir</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <p className="text-muted-foreground">
                {sortedDestinations.length} destination{sortedDestinations.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </div>
        </section>

        {/* Destinations Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedDestinations.map((destination) => (
                <Card key={destination.id} className="hover-lift border-0 shadow-soft overflow-hidden">
                  <div className="relative h-64">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      ₹{destination.price.toLocaleString()}
                    </div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{destination.rating}</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-xl">{destination.name}</h3>
                      <div className="flex items-center text-muted-foreground text-sm">
                        <Clock className="h-4 w-4 mr-1" />
                        {destination.duration}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{destination.description}</p>
                    
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {destination.highlights.map((highlight, index) => (
                          <span
                            key={index}
                            className="bg-muted px-2 py-1 rounded-md text-sm text-muted-foreground"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Users className="h-4 w-4 mr-1" />
                          <span>Up to 12 people</span>
                        </div>
                        <Link to={`/destinations/${destination.id}`}>
                          <Button>View Details</Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 hero-gradient text-white">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <MapPin className="h-12 w-12 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Can't Find Your Dream Destination?</h2>
            <p className="text-lg mb-6">
              Let our travel experts create a custom itinerary just for you
            </p>
            <a href="http://wa.me/+919588711596" target='_blank'><Button size="lg" className="bg-green-400 hover:bg-green-700 shadow-hero text-lg px-8 py-3">
              Contact Our Experts
            </Button></a>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Destinations;