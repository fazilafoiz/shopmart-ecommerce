import { Link } from 'react-router-dom';
import { FiPackage, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => (
  <footer className="bg-navy text-white mt-auto">
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Brand */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <FiPackage className="text-white text-lg" />
          </div>
          <div>
            <span className="text-white font-black text-xl">Shop</span>
            <span className="text-amber-400 font-black text-xl">Mart</span>
          </div>
        </div>
        <p className="text-white/60 text-sm leading-relaxed mb-4">Your one-stop destination for everything you need, delivered fast and safely.</p>
        <div className="flex gap-3">
          {[FaFacebook, FaTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
            <a key={i} href="#" className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
              <Icon className="text-sm" />
            </a>
          ))}
        </div>
      </div>

      {/* Links */}
      {[
        { title: 'Quick Links', links: [{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: 'My Orders', to: '/orders' }, { label: 'Wishlist', to: '/wishlist' }] },
        { title: 'Categories', links: [{ label: 'Electronics', to: '/products?category=Electronics' }, { label: 'Clothing', to: '/products?category=Clothing' }, { label: 'Books', to: '/products?category=Books' }, { label: 'Kitchen', to: '/products?category=Kitchen' }] },
        { title: 'Contact Us', isContact: true },
      ].map((col) => (
        <div key={col.title}>
          <h3 className="font-bold mb-4 text-white">{col.title}</h3>
          {col.isContact ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white/60 text-sm"><FiMail className="text-primary flex-shrink-0" /> support@shopmart.in</div>
              <div className="flex items-center gap-2 text-white/60 text-sm"><FiPhone className="text-primary flex-shrink-0" /> +91 98765 43210</div>
              <div className="flex items-center gap-2 text-white/60 text-sm"><FiMapPin className="text-primary flex-shrink-0" /> Mumbai, Maharashtra, India</div>
            </div>
          ) : (
            <ul className="space-y-2">
              {col.links.map(link => (
                <li key={link.label}><Link to={link.to} className="text-white/60 hover:text-white text-sm transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>

    {/* Bottom bar */}
    <div className="border-t border-white/10 py-5">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-white/40 text-xs">© 2024 ShopMart. All rights reserved. Built with MERN Stack.</p>
        <div className="flex gap-4">
          {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(item => (
            <a key={item} href="#" className="text-white/40 hover:text-white/70 text-xs transition-colors">{item}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
