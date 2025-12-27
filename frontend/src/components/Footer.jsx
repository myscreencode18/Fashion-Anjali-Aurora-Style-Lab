import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 px-6 md:px-12 lg:px-24 py-16 bg-[var(--color-bg)]">
      
      {/* Top Row */}
      <div className="flex flex-col md:flex-row justify-between gap-12">

        {/* Brand */}
        <div>
          <h3 className="heading-primary text-2xl mb-2">
            Anjali Aurora
          </h3>
          <p className="text-body text-muted max-w-xs">
            Editorial fashion, local stories, and sustainable style —
            rooted in Indore.
          </p>
        </div>

        {/* Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          
          {/* Explore */}
          <div>
            <h4 className="heading-secondary text-sm mb-4">Explore</h4>
            <ul className="space-y-2 text-muted text-sm">
              <li><Link to="/looks" className="hover:text-[var(--color-accent-cyan)]">Looks</Link></li>
              <li><Link to="/studio" className="hover:text-[var(--color-accent-cyan)]">Studio</Link></li>
              <li><Link to="/local-style" className="hover:text-[var(--color-accent-cyan)]">Local Style</Link></li>
              <li><Link to="/shop-local" className="hover:text-[var(--color-accent-cyan)]">Shop Local</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="heading-secondary text-sm mb-4">Community</h4>
            <ul className="space-y-2 text-muted text-sm">
              <li><Link to="/community-spotlights" className="hover:text-[var(--color-accent-cyan)]">Community Spotlights</Link></li>
              <li><Link to="/events" className="hover:text-[var(--color-accent-cyan)]">Events & Workshops</Link></li>
              <li><Link to="/press" className="hover:text-[var(--color-accent-cyan)]">Press & Features</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="heading-secondary text-sm mb-4">Connect</h4>
            <ul className="space-y-2 text-muted text-sm">
              <li><a href="https://instagram.com" target="_blank" className="hover:text-[var(--color-accent-cyan)]">Instagram</a></li>
              <li><a href="https://youtube.com" target="_blank" className="hover:text-[var(--color-accent-cyan)]">YouTube</a></li>
              <li><Link to="/contact" className="hover:text-[var(--color-accent-cyan)]">Contact</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Row */}
      <div className="mt-12 flex flex-col md:flex-row justify-between items-center text-xs text-muted gap-4">
        <span>© {new Date().getFullYear()} Anjali Aurora</span>
        <span>Designed with intention in Indore</span>
      </div>

    </footer>
  );
};

export default Footer;
