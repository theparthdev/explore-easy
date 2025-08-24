import { Link } from 'react-router-dom';
import { Plane, Facebook, Twitter, Instagram, Github, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Plane className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl text-gradient">Explore Easy</span>
            </div>
            <p className="text-muted-foreground">
              Making travel dreams come true with personalized experiences and unbeatable prices.
            </p>
            {/* Social Media */}
            <div className="flex space-x-4">
              <a href="http://https://www.instagram.com/parth_behl_namberdar_0685" target="_blank" rel="noopener noreferrer"> <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary transition-travel cursor-pointer" /></a>
             
              <a href="http://www.x.com" target="_blank" rel="noopener noreferrer"><Twitter className="h-5 w-5 text-muted-foreground hover:text-primary transition-travel cursor-pointer" /></a>
             <a href="http://www.github.com/theparthdev" target="_blank" rel="noopener noreferrer"> <Github className="h-5 w-5 text-muted-foreground hover:text-primary transition-travel cursor-pointer" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/destinations" className="block text-muted-foreground hover:text-primary transition-travel">
                Destinations
              </Link>
              <Link to="/services" className="block text-muted-foreground hover:text-primary transition-travel">
                Services
              </Link>
              <Link to="/about" className="block text-muted-foreground hover:text-primary transition-travel">
                About Us
              </Link>
              <Link to="/contact" className="block text-muted-foreground hover:text-primary transition-travel">
                Contact
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Services</h3>
            <div className="space-y-2">
              <p className="text-muted-foreground">Flight Booking</p>
              <p className="text-muted-foreground">Hotel Booking</p>
              <p className="text-muted-foreground">Tour Packages</p>
              <p className="text-muted-foreground">Travel Insurance</p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+91 95887 11596</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>namberdarparth@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>PIET, Panipat, Haryana, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
          <p className='text-black'>Developed By Parth </p>
          <p className='text-black'>&copy; 2025 Explore Easy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;