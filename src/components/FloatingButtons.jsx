import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-4">
      {/* Call Button */}
      <a
        href="tel:+919876543210"
        className="w-14 h-14 bg-luxuryGold rounded-full shadow-xl flex items-center justify-center text-deepBlack hover:bg-yellow-400 transition-colors transform hover:scale-110"
        aria-label="Call Us"
      >
        <FaPhoneAlt size={22} />
      </a>
      
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] rounded-full shadow-xl flex items-center justify-center text-white hover:bg-[#20bd5a] transition-colors transform hover:scale-110"
        aria-label="WhatsApp Us"
      >
        <FaWhatsapp size={28} />
      </a>
    </div>
  );
};

export default FloatingButtons;
