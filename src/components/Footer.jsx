import { FaInstagram, FaFacebookF, FaTwitter, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-darkGray border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-playfair font-bold text-white mb-4">
            Spice <span className="text-luxuryGold">Haven</span>
          </h3>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Experience the finest culinary journey in Kochi. Where tradition meets modern luxury in every bite.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-300 hover:text-luxuryGold hover:border-luxuryGold transition-colors">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-300 hover:text-luxuryGold hover:border-luxuryGold transition-colors">
              <FaFacebookF size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-300 hover:text-luxuryGold hover:border-luxuryGold transition-colors">
              <FaTwitter size={18} />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-lg font-playfair text-white mb-4">Explore</h4>
          <ul className="space-y-3 text-gray-400">
            <li><Link to="/" className="hover:text-luxuryGold transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-luxuryGold transition-colors">About Us</Link></li>
            <li><Link to="/menu" className="hover:text-luxuryGold transition-colors">Menu</Link></li>
            <li><Link to="/gallery" className="hover:text-luxuryGold transition-colors">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-luxuryGold transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-playfair text-white mb-4">Contact Info</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start">
              <FaMapMarkerAlt className="text-luxuryGold mt-1 mr-3 shrink-0" />
              <span>123 Marine Drive, Fort Kochi, Kerala 682001, India</span>
            </li>
            <li className="flex items-center">
              <FaPhoneAlt className="text-luxuryGold mr-3 shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center">
              <FaEnvelope className="text-luxuryGold mr-3 shrink-0" />
              <span>reservations@spicehaven.com</span>
            </li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div>
          <h4 className="text-lg font-playfair text-white mb-4">Opening Hours</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="flex justify-between">
              <span>Mon - Thu:</span>
              <span>11:00 AM - 10:30 PM</span>
            </li>
            <li className="flex justify-between border-t border-white/5 pt-2">
              <span>Fri - Sun:</span>
              <span>11:00 AM - 11:30 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 text-center text-gray-500 text-xs mt-12 pt-8 border-t border-white/5">
        &copy; {new Date().getFullYear()} Spice Haven Kochi. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
