import React, { useState } from 'react';
import { Phone, User, Stethoscope, FileText, Home, Building, Users, Baby, Brain, Beaker, Calendar, Video, Globe, Bot, ChevronDown, ChevronUp, LogIn, Menu, X} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [productsOpen, setProductsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
     
      <div className="navbar-top">
        <div className="navbar-top-container">
          <div className="navbar-top-links">
            <a href="#signin" className="top-link">
              Sign In <LogIn size={16} />
            </a>
            <a href="#help" className="top-link">
              Help Center
            </a>
            <a href="tel:8669383272" className="top-link">
              Call sales <Phone size={14} /> (866) 938-3272
            </a>
          </div>
        </div>
      </div>

    
      <div className="navbar-container">
        <div className="navbar-left">
          <div className="logo">
          <svg className='tree' xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trees-icon lucide-trees"><path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/></svg>
            <span className="logo-text">tebra</span>
          </div>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`navbar-center ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <div 
            className="nav-item"
            onMouseEnter={() => setProductsOpen(true)} 
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button className="nav-link">
              Products {productsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {productsOpen && <ProductsDropdown />}
          </div>

          <a href="#pricing" className="nav-link">Pricing</a>

          <div 
            className="nav-item"
            onMouseEnter={() => setResourcesOpen(true)} 
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button className="nav-link">
              Resources <span className="new-badge">New</span> {resourcesOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {resourcesOpen && <ResourcesDropdown />}
          </div>

          <div 
            className="nav-item"
            onMouseEnter={() => setAboutOpen(true)} 
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button className="nav-link">
              About {aboutOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {aboutOpen && <AboutDropdown />}
          </div>
        </div>

        <div className="navbar-right">
          <a href="#tour" className="btn-tour">Take a tour</a>
          <a href="#demo" className="btn-demo">Get a demo</a>
        </div>
      </div>
    </nav>
  );
};

const ProductsDropdown = () => (
  <div className="dropdown-menu products-dropdown">
    <div className="dropdown-grid">
      <div className="dropdown-section">
        <h4 className="section-title">PRODUCTS</h4>
        <DropdownItem 
          icon={<User size={22} />} 
          title="Patient Experience" 
          desc="Combine exceptional care with exceptional patient experience" 
        />
        <DropdownItem 
          icon={<Stethoscope size={22} />} 
          title="EHR" 
          desc="Increase time with patients, reduce paperwork, and maximize reimbursements." 
        />
        <DropdownItem 
          icon={<FileText size={22} />} 
          title="Billing & Payments" 
          desc="Effortlessly collect faster and at higher rates." 
        />
      </div>

      <div className="dropdown-section">
        <h4 className="section-title">PRACTICE TYPE</h4>
        <DropdownItem 
          icon={<Home size={22} />} 
          title="Independent Practices" 
          desc="Experience digital tools and support built to help independent practices." 
        />
        <DropdownItem 
          icon={<Building size={22} />} 
          title="Billing Companies" 
          desc="Advanced billing solutions to optimize your company's revenue cycle." 
        />
      </div>

      <div className="dropdown-section">
        <h4 className="section-title">SPECIALTY</h4>
        <DropdownItem 
          icon={<Users size={22} />} 
          title="Family Medicine" 
          desc="Comprehensive tools to enhance care and streamline family medicine practices."
        />
        <DropdownItem 
          icon={<Stethoscope size={22} />} 
          title="Primary Care" 
        />
        <DropdownItem 
          icon={<Baby size={22} />} 
          title="Pediatrics" 
        />
        <DropdownItem 
          icon={<Brain size={22} />} 
          title="Mental Health" 
        />
      </div>

      <div className="dropdown-section">
        <h4 className="section-title">POPULAR FEATURES</h4>
        <DropdownItem icon={<Beaker size={22} />} title="Electronic Labs" />
        <DropdownItem icon={<User size={22} />} title="Patient Portal" />
        <DropdownItem icon={<Calendar size={22} />} title="Online Scheduling" />
        <DropdownItem icon={<Video size={22} />} title="Telehealth" />
        <DropdownItem icon={<Globe size={22} />} title="Practice Websites" />
        <DropdownItem icon={<Bot size={22} />} title="AI Smart Staff" />
      </div>
    </div>
  </div>
);

const ResourcesDropdown = () => (
  <div className="dropdown-menu resources-dropdown">
    <div className="dropdown-grid-resources">
      <div className="dropdown-section">
        <h4 className="section-title">RESOURCES</h4>
        <DropdownItem 
          icon={<FileText size={22} />} 
          title="The Intake" 
          desc="Insights for those starting, managing and growing independent healthcare practices." 
        />
        <DropdownItem 
          icon={<FileText size={22} />} 
          title="Resource Library" 
          desc="Access valuable guides, tools, and insights in Tebra's resource library." 
        />
        <DropdownItem 
          icon={<FileText size={22} />} 
          title="Product Blog" 
          desc="Get tips and insights to maximize Tebra's products and features." 
        />
      </div>
      <div className="dropdown-section">
        <DropdownItem 
          icon={<Users size={22} />} 
          title="Testimonials" 
          desc="Discover why healthcare businesses trust Tebra time and again." 
        />
        <DropdownItem 
          icon={<FileText size={22} />} 
          title="Case Studies" 
          desc="Get inspired by industry leaders, learn from experts." 
        />
        <DropdownItem 
          icon={<Globe size={22} />} 
          title="News Room" 
          desc="Stay up to date with what's new and notable in the world of Tebra." 
        />
      </div>
    </div>
  </div>
);

const AboutDropdown = () => (
  <div className="dropdown-menu about-dropdown">
    <div className="dropdown-grid-about">
      <div className="dropdown-section">
        <h4 className="section-title">ABOUT</h4>
        <DropdownItem 
          title="Our Story" 
          desc="We're redefining practice success at the crossroads of compassion and connectivity." 
        />
        <DropdownItem 
          title="Leadership" 
          desc="Meet the team leading the charge to bring complete well-being to practices, providers, and patients." 
        />
        <DropdownItem 
          title="Partners" 
          desc="Market best-in-class healthcare solutions for providers and practices nationwide." 
        />
      </div>
      <div className="dropdown-section">
        <DropdownItem 
          title="Investors" 
          desc="The Tebra investment partners fuel our commitment to unlocking better healthcare." 
        />
        <DropdownItem 
          title="DEI" 
          desc="We're committed to celebrating diverse personalities, backgrounds, and experiences." 
        />
        <DropdownItem 
          title="Careers" 
          desc="At Tebra, we're building the future of well-being together." 
        />
      </div>
      
    </div>
  </div>
);

const DropdownItem = ({ icon, title, desc }) => (
  <div className="dropdown-item">
    {icon && <div className="dropdown-icon">{icon}</div>}
    <div>
      <div className="item-title">{title}</div>
      {desc && <div className="item-desc">{desc}</div>}
    </div>
  </div>
);

export default Navbar;