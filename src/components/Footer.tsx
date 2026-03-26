import { Link } from 'react-router-dom';
import { BookOpen, Github, Twitter, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative border-t border-border bg-card/50">
      {/* Wave SVG */}
      <div className="absolute -top-px left-0 right-0 overflow-hidden">
        <svg viewBox="0 0 1440 40" fill="none" className="w-full">
          <path d="M0 40V20C240 0 480 0 720 20C960 40 1200 40 1440 20V40H0Z" fill="hsl(var(--card))" fillOpacity="0.5"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-hero)' }}>
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-xl font-montserrat font-bold gradient-text">LearnPro</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Empowering learners worldwide with premium courses and cutting-edge education technology.
            </p>
          </div>

          {[
            { title: 'Platform', links: ['Browse Courses', 'Become Instructor', 'Pricing', 'Enterprise'] },
            { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Press'] },
            { title: 'Support', links: ['Help Center', 'Contact', 'Privacy Policy', 'Terms'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-montserrat font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 LearnPro. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[Twitter, Youtube, Linkedin, Github].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
