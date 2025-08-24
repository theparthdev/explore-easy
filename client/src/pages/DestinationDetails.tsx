import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, Users, MapPin, Calendar, Shield, ArrowLeft } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import goaImage from '@/assets/goa.jpg'
import jaipurImage from '@/assets/jaipur.jpg'
import keralaImage from '@/assets/kerala.jpg'
import kashmirImage from '@/assets/kashmir.jpg'
import ladakhImage from '@/assets/ladakh.jpg'
import varanasiImage from '@/assets/varansi.jpg'
import andamanImage from '@/assets/andaman.jpg'

const DestinationDetails = () => {
  const { id } = useParams();

  const destinations: Record<number, any> = {
   1: {
  name: 'Goa, India',
  image: goaImage,
  price: 1299,
  duration: '6 days',
  rating: 4.8,
  description: 'Discover Goa’s golden beaches, vibrant nightlife, Portuguese architecture, and spice plantations. Perfect for both relaxation and adventure.',
  highlights: [
    'Calangute & Baga Beaches',
    'Dudhsagar Waterfalls',
    'Spice Plantation Tour',
    'Old Goa Churches (UNESCO)',
    'Goan Nightlife & Casinos'
  ],
  itinerary: [
    { day: 1, title: 'Arrival in Goa', activities: 'Airport transfer, hotel check-in, welcome dinner' },
    { day: 2, title: 'North Goa Beaches', activities: 'Calangute, Baga, Anjuna, water sports' },
    { day: 3, title: 'South Goa Heritage', activities: 'Old Goa churches, Miramar Beach, Dona Paula' },
    { day: 4, title: 'Dudhsagar & Spice Tour', activities: 'Jeep safari, spice plantation, traditional lunch' },
    { day: 5, title: 'Leisure & Nightlife', activities: 'Relax at beach, shopping, optional casino/nightclub' },
    { day: 6, title: 'Departure', activities: 'Free morning, airport transfer' },
  ],
  included: [
    '5 nights in 4-star resort',
    'Daily breakfast and 2 dinners',
    'Airport transfers & transportation',
    'Spice plantation entry & lunch',
    'Dudhsagar jeep safari',
    'Guided sightseeing tours'
  ],
  notIncluded: [
    'Flights',
    'Travel insurance',
    'Personal expenses',
    'Lunches (except mentioned)',
    'Tips and gratuities'
  ],
},

2: {
  name: 'Jaipur, Rajasthan',
  image: jaipurImage,
  price: 999,
  duration: '5 days',
  rating: 4.7,
  description: 'Explore Jaipur, the Pink City, with its royal palaces, majestic forts, colorful bazaars, and Rajasthani traditions.',
  highlights: [
    'Amber Fort Elephant/Jeep Ride',
    'City Palace & Jantar Mantar',
    'Hawa Mahal',
    'Albert Hall Museum',
    'Rajasthani Folk Dance Dinner'
  ],
  itinerary: [
    { day: 1, title: 'Arrival in Jaipur', activities: 'Check-in, leisure evening' },
    { day: 2, title: 'Amber Fort & Jaigarh', activities: 'Amber Fort ride, Jaigarh Fort, Jal Mahal visit' },
    { day: 3, title: 'City Tour', activities: 'City Palace, Jantar Mantar, Hawa Mahal, shopping' },
    { day: 4, title: 'Culture Evening', activities: 'Albert Hall, Rajasthani folk show with dinner' },
    { day: 5, title: 'Departure', activities: 'Free time, airport transfer' },
  ],
  included: [
    '4 nights in heritage hotel',
    'Daily breakfast & 2 dinners',
    'Private car with driver',
    'Entry fees for monuments',
    'Cultural program with dinner'
  ],
  notIncluded: [
    'Flights/train tickets',
    'Insurance',
    'Personal expenses',
    'Lunches (except mentioned)',
    'Tips'
  ],
},

3: {
  name: 'Kerala Backwaters',
  image: keralaImage,
  price: 1599,
  duration: '6 days',
  rating: 4.9,
  description: 'Sail through the backwaters, relax on beaches, and explore lush green hills in Kerala, God’s Own Country.',
  highlights: [
    'Houseboat Cruise in Alleppey',
    'Munnar Tea Gardens',
    'Periyar Wildlife Sanctuary',
    'Kovalam Beach',
    'Kathakali Dance Show'
  ],
  itinerary: [
    { day: 1, title: 'Arrival in Kochi', activities: 'Check-in, Kochi city tour' },
    { day: 2, title: 'Munnar', activities: 'Drive to Munnar, tea garden visit' },
    { day: 3, title: 'Periyar', activities: 'Wildlife sanctuary, spice market' },
    { day: 4, title: 'Alleppey', activities: 'Houseboat cruise, stay on backwaters' },
    { day: 5, title: 'Kovalam', activities: 'Beach leisure, water sports, Ayurveda massage' },
    { day: 6, title: 'Departure', activities: 'Free morning, airport transfer' },
  ],
  included: [
    '5 nights in hotels/houseboat',
    'Daily breakfast, 2 dinners',
    'Houseboat with all meals',
    'Transport with driver',
    'Cultural dance program'
  ],
  notIncluded: [
    'Flights',
    'Insurance',
    'Personal expenses',
    'Lunches (except mentioned)',
    'Tips'
  ],
},

4: {
  name: 'Kashmir, India',
  image: kashmirImage,
  price: 1899,
  duration: '7 days',
  rating: 5.0,
  description: 'Paradise on Earth – snow-capped peaks, serene lakes, lush valleys, and breathtaking beauty of Kashmir.',
  highlights: [
    'Shikara Ride in Dal Lake',
    'Gulmarg Cable Car',
    'Sonmarg Valley',
    'Mughal Gardens in Srinagar',
    'Pahalgam River Rafting'
  ],
  itinerary: [
    { day: 1, title: 'Arrival in Srinagar', activities: 'Shikara ride, houseboat stay' },
    { day: 2, title: 'Srinagar City Tour', activities: 'Mughal Gardens, local market' },
    { day: 3, title: 'Gulmarg Excursion', activities: 'Cable car, snow activities' },
    { day: 4, title: 'Pahalgam', activities: 'Aru Valley, Betaab Valley, rafting' },
    { day: 5, title: 'Sonmarg', activities: 'Day trip, glacier visit' },
    { day: 6, title: 'Free Day in Srinagar', activities: 'Shopping, leisure' },
    { day: 7, title: 'Departure', activities: 'Airport transfer' },
  ],
  included: [
    '6 nights in deluxe hotels/houseboats',
    'Daily breakfast & 3 dinners',
    'Transport with driver',
    'Shikara ride & Gulmarg cable car',
    'All sightseeing tours'
  ],
  notIncluded: [
    'Flights',
    'Insurance',
    'Personal expenses',
    'Lunches',
    'Tips'
  ],
},

5: {
  name: 'Ladakh, India',
  image: ladakhImage,
  price: 2199,
  duration: '7 days',
  rating: 4.9,
  description: 'High-altitude desert landscapes, monasteries, pristine lakes, and adventurous roads of Ladakh await you.',
  highlights: [
    'Pangong Lake',
    'Nubra Valley',
    'Magnetic Hill',
    'Thiksey Monastery',
    'Leh Palace'
  ],
  itinerary: [
    { day: 1, title: 'Arrival in Leh', activities: 'Acclimatization, evening leisure' },
    { day: 2, title: 'Leh Sightseeing', activities: 'Shanti Stupa, Leh Palace, markets' },
    { day: 3, title: 'Nubra Valley', activities: 'Khardung La Pass, Hunder Sand Dunes, camel ride' },
    { day: 4, title: 'Turtuk Village', activities: 'Explore border village, local culture' },
    { day: 5, title: 'Pangong Lake', activities: 'Overnight by the lake, photography' },
    { day: 6, title: 'Monasteries Tour', activities: 'Thiksey & Hemis monasteries' },
    { day: 7, title: 'Departure', activities: 'Airport transfer' },
  ],
  included: [
    '6 nights in deluxe hotels/camps',
    'Daily breakfast & dinner',
    'Transport with driver',
    'All permits & passes',
    'Guided sightseeing'
  ],
  notIncluded: [
    'Flights',
    'Insurance',
    'Lunches',
    'Personal expenses',
    'Tips'
  ],
},

6: {
  name: 'Varanasi, Uttar Pradesh',
  image: varanasiImage,
  price: 899,
  duration: '4 days',
  rating: 4.6,
  description: 'Spiritual capital of India, famous for the Ganga Aarti, ghats, temples, and centuries-old traditions.',
  highlights: [
    'Evening Ganga Aarti',
    'Boat Ride on Ganges',
    'Kashi Vishwanath Temple',
    'Sarnath Excursion',
    'Silk Weaving Tour'
  ],
  itinerary: [
    { day: 1, title: 'Arrival in Varanasi', activities: 'Evening Ganga Aarti at Dashashwamedh Ghat' },
    { day: 2, title: 'Spiritual Tour', activities: 'Morning boat ride, Kashi Vishwanath temple, ghats tour' },
    { day: 3, title: 'Sarnath', activities: 'Buddhist pilgrimage, museum visit' },
    { day: 4, title: 'Departure', activities: 'Shopping & airport transfer' },
  ],
  included: [
    '3 nights in 3-star hotel',
    'Daily breakfast',
    'Boat ride on Ganges',
    'Local guide',
    'Transfers & sightseeing'
  ],
  notIncluded: [
    'Flights/train tickets',
    'Lunch & dinner',
    'Insurance',
    'Personal expenses',
    'Tips'
  ],
},

7: {
  name: 'Andaman Islands',
  image: andamanImage,
  price: 1799,
  duration: '6 days',
  rating: 4.8,
  description: 'Crystal clear waters, coral reefs, pristine beaches, and water sports paradise of India.',
  highlights: [
    'Havelock Island',
    'Radhanagar Beach',
    'Scuba Diving & Snorkeling',
    'Cellular Jail Light Show',
    'Ross Island'
  ],
  itinerary: [
    { day: 1, title: 'Arrival in Port Blair', activities: 'Cellular Jail visit, light & sound show' },
    { day: 2, title: 'Havelock Island', activities: 'Ferry transfer, Radhanagar Beach' },
    { day: 3, title: 'Water Sports', activities: 'Scuba diving, snorkeling, leisure' },
    { day: 4, title: 'Neil Island', activities: 'Natural bridge, coral reef exploration' },
    { day: 5, title: 'Ross Island & North Bay', activities: 'Historical ruins, beach activities' },
    { day: 6, title: 'Departure', activities: 'Airport transfer' },
  ],
  included: [
    '5 nights in beach resorts',
    'Daily breakfast & 2 dinners',
    'Ferry tickets between islands',
    'Scuba/snorkeling experience',
    'All transfers & sightseeing'
  ],
  notIncluded: [
    'Flights',
    'Travel insurance',
    'Personal expenses',
    'Lunches (except mentioned)',
    'Tips'
  ],
},

  };

  const destination = destinations[Number(id) as keyof typeof destinations];

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Destination Not Found</h1>
          <Link to="/destinations">
            <Button>Back to Destinations</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-20">
        {/* Hero Section */}
        <section
          className="relative h-96 flex items-end overflow-hidden"
          style={{
            backgroundImage: `url(${destination.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 overlay-gradient" />
          <div className="relative z-10 w-full p-8">
            <div className="max-w-7xl mx-auto">
              <Link to="/destinations" className="inline-flex items-center text-white mb-4 hover:text-primary-light transition-travel">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Destinations
              </Link>
              <div className="flex items-center justify-between text-white">
                <div>
                  <h1 className="text-5xl font-bold mb-2">{destination.name}</h1>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                      <span className="font-medium">{destination.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 mr-1" />
                      <span>{destination.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-5 w-5 mr-1" />
                      <span>Up to 12 people</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">₹{destination.price.toLocaleString()}</div>
                  <div className="text-primary-light">per person</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Description */}
                <div>
                  <h2 className="text-3xl font-bold mb-4">About This Destination</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">{destination.description}</p>
                </div>

                {/* Highlights */}
                <div>
                  <h2 className="text-3xl font-bold mb-6">Tour Highlights</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {destination.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="h-2 w-2 bg-primary rounded-full" />
                        <span className="text-muted-foreground">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Itinerary */}
                <div>
                  <h2 className="text-3xl font-bold mb-6">Day-by-Day Itinerary</h2>
                  <div className="space-y-4">
                    {destination.itinerary.map((day, index) => (
                      <Card key={index} className="border-l-4 border-l-primary">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <Badge variant="secondary" className="text-primary">
                              Day {day.day}
                            </Badge>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg mb-2">{day.title}</h3>
                              <p className="text-muted-foreground">{day.activities}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* What's Included */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-green-600">What's Included</h2>
                    <ul className="space-y-2">
                      {destination.included.map((item, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="h-2 w-2 bg-green-500 rounded-full mt-2" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-red-600">Not Included</h2>
                    <ul className="space-y-2">
                      {destination.notIncluded.map((item, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="h-2 w-2 bg-red-500 rounded-full mt-2" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Booking Card */}
                <Card className="sticky top-24 shadow-travel">
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <div className="text-4xl font-bold text-primary mb-2">
                        ₹{destination.price.toLocaleString()}
                      </div>
                      <div className="text-muted-foreground">per person ({destination.duration})</div>
                    </div>
                    
                    <div className="space-y-4 mb-6">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="font-medium">{destination.duration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Group Size:</span>
                        <span className="font-medium">Up to 12 people</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Rating:</span>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
                          <span className="font-medium">{destination.rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4">
                      <a href="http://wa.me/+919588711596" target='_blank'><Button size="lg" className="hero-gradient w-full shadow-hero text-lg px-8 py-3">
              Book your Trip Today
            </Button></a>
                   
                      <Link to="/contact">
                        <Button variant="ghost" className="w-full bg-green-400">
                          Ask Questions
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>

                {/* Features */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4">Why Choose This Tour?</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Shield className="h-5 w-5 text-green-500" />
                        <span className="text-sm">Free cancellation up to 48h</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Users className="h-5 w-5 text-blue-500" />
                        <span className="text-sm">Small group experience</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-5 w-5 text-purple-500" />
                        <span className="text-sm">Flexible departure dates</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-5 w-5 text-red-500" />
                        <span className="text-sm">Local expert guides</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default DestinationDetails;