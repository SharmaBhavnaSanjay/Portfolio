const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Portfolio data endpoint
app.get('/api/portfolio', (req, res) => {
  res.json({
    personalInfo: {
      name: "Bhavna Sharma",
      title: "Shopify Developer",
      email: "bhavna.sharma@example.com",
      location: "India",
      bio: "Experienced Shopify developer with 1.5 years of expertise in building custom e-commerce solutions, theme development, and app integrations. Specialized in creating high-performance stores for leading brands."
    },
    experience: [
      {
        id: 1,
        company: "Mensa Brands",
        position: "Shopify Developer",
        duration: "1.5 years",
        description: "Developed and maintained 23+ Shopify stores for various brands including Anubhutee, BonOrganik, Botanic Hearth, Dennis Lingo, Folkulture, and many more. Created custom themes, integrated third-party apps, optimized store performance, and implemented advanced features to enhance user experience and conversion rates.",
        technologies: ["Liquid", "JavaScript", "Shopify API", "HTML/CSS", "SCSS", "Shopify CLI", "Theme Customization", "App Integration"]
      }
    ],
    skills: [
      {
        category: "Shopify Core",
        items: ["Liquid Templating", "Theme Development", "Theme Customization", "Shopify CLI", "Store Setup & Configuration", "Shopify Admin", "Metafields", "Shopify Sections"]
      },
      {
        category: "Shopify Advanced",
        items: ["Shopify API Integration", "GraphQL", "REST API", "App Development", "Webhooks", "Scripts & Functions", "Checkout Extensions", "Storefront API"]
      },
      {
        category: "Frontend Development",
        items: ["HTML5", "CSS3", "SCSS/SASS", "JavaScript (ES6+)", "React", "Responsive Design", "Mobile-First Design", "Cross-Browser Compatibility"]
      },
      {
        category: "E-commerce",
        items: ["Product Management", "Inventory Management", "Payment Gateway Integration", "Shipping Configuration", "Discount & Promotions", "SEO Optimization", "Performance Optimization"]
      },
      {
        category: "Tools & Technologies",
        items: ["Git & GitHub", "VS Code", "Shopify Partners Dashboard", "Figma", "Postman", "Chrome DevTools", "Shopify Theme Inspector", "Node.js", "Express.js"]
      }
    ],
    projects: [
      {
        id: 1,
        title: "MyFitness",
        description: "India's 1st U.S. FDA Registered Peanut Butter Brand. Developed a comprehensive e-commerce platform with health-focused design, product information architecture, and optimized checkout flow. Implemented advanced product filtering and nutritional information display.",
        technologies: ["Liquid", "JavaScript", "SCSS", "Shopify", "Product Management"],
        demo: "https://myfitness-official-store.myshopify.com",
        company: "Mensa Brands",
        featured: true
      },
      {
        id: 2,
        title: "Dennis Lingo",
        description: "Premium fashion and lifestyle brand e-commerce platform. Built custom theme with sophisticated product showcase, size guide integration, and seamless shopping experience. Implemented advanced filtering and recommendation systems.",
        technologies: ["Liquid", "JavaScript", "SCSS", "Shopify", "Theme Development"],
        demo: "https://dennislingo.myshopify.com",
        company: "Mensa Brands",
        featured: true
      },
      {
        id: 3,
        title: "Villain",
        description: "Contemporary fashion brand with bold, edgy design aesthetic. Developed custom theme with dynamic product displays, interactive elements, and modern UI/UX. Optimized for mobile-first shopping experience.",
        technologies: ["Liquid", "JavaScript", "SCSS", "Shopify", "Custom Theme"],
        demo: "https://villain-896.myshopify.com",
        company: "Mensa Brands",
        featured: true
      },
      {
        id: 4,
        title: "Botanic Hearth India",
        description: "Indian market e-commerce platform for Botanic Hearth. Developed localized features including regional payment gateways, currency conversion, and localized content. Implemented multi-language support and region-specific product catalogs.",
        technologies: ["Liquid", "JavaScript", "SCSS", "Shopify", "Localization"],
        demo: "https://in-botanichearth.myshopify.com",
        company: "Mensa Brands",
        featured: true
      },
      {
        id: 5,
        title: "Botanic Hearth USA",
        description: "US market e-commerce platform with optimized checkout flow and shipping integrations. Built custom shipping calculator, product recommendation engine, and streamlined payment processing for enhanced conversion rates.",
        technologies: ["Liquid", "JavaScript", "Shopify", "Payment Integration"],
        demo: "https://botanichearth.myshopify.com",
        company: "Mensa Brands",
        featured: true
      },
      {
        id: 6,
        title: "Ishin",
        description: "Fashion brand store with modern design and enhanced product showcase.",
        technologies: ["Liquid", "JavaScript", "SCSS"],
        demo: "https://ishin-online.myshopify.com",
        company: "Mensa Brands",
        featured: true
      },
      {
        id: 7,
        title: "PartyPropz",
        description: "Comprehensive party supplies e-commerce platform. Created vibrant, user-friendly interface with intuitive category navigation, product bundling features, and streamlined checkout process. Enhanced user engagement through interactive elements.",
        technologies: ["Liquid", "JavaScript", "Shopify", "E-commerce Optimization"],
        demo: "https://partypropz-com.myshopify.com",
        company: "Mensa Brands",
        featured: true
      },
      {
        id: 8,
        title: "Anubhutee",
        description: "E-commerce store for Anubhutee brand with custom theme development and optimization.",
        technologies: ["Liquid", "JavaScript", "SCSS", "Shopify"],
        demo: "https://anubhutee-store.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 9,
        title: "BonOrganik",
        description: "Organic products store with custom features and seamless user experience.",
        technologies: ["Liquid", "JavaScript", "Shopify API"],
        demo: "http://born-organic.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 10,
        title: "Folkulture India",
        description: "Indian ethnic wear store with cultural design elements and regional customization.",
        technologies: ["Liquid", "JavaScript", "Shopify"],
        demo: "https://folkulture-store.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 11,
        title: "Folkulture USA",
        description: "US market store for Folkulture with international shipping and payment integration.",
        technologies: ["Liquid", "JavaScript", "Shopify API"],
        demo: "https://usa-folkulture.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 12,
        title: "HighStar",
        description: "Premium products store with high-end design and advanced filtering options.",
        technologies: ["Liquid", "JavaScript", "SCSS"],
        demo: "https://in-highstar.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 13,
        title: "HubberHolme",
        description: "Home and lifestyle products store with intuitive navigation and product discovery.",
        technologies: ["Liquid", "JavaScript", "Shopify"],
        demo: "https://hubberholme.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 14,
        title: "Karagiri",
        description: "Premium fashion store with elegant design and smooth shopping experience.",
        technologies: ["Liquid", "JavaScript", "Shopify"],
        demo: "https://karagiri.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 15,
        title: "Karagiri Global",
        description: "Global expansion store for Karagiri with multi-currency and international features.",
        technologies: ["Liquid", "JavaScript", "Shopify API"],
        demo: "https://karagiri-global.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 16,
        title: "KatchOn",
        description: "Sports and fitness products store with dynamic product displays.",
        technologies: ["Liquid", "JavaScript", "SCSS"],
        demo: "https://katchon.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 17,
        title: "Lilpicks",
        description: "Kids products store with family-friendly design and easy navigation.",
        technologies: ["Liquid", "JavaScript", "Shopify"],
        demo: "https://lilpicks-official.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 18,
        title: "Majestic Pure USA",
        description: "Beauty and wellness products store with product reviews and recommendations.",
        technologies: ["Liquid", "JavaScript", "Shopify API"],
        demo: "https://majesticpure.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 19,
        title: "Priyaasi",
        description: "Fashion and accessories store with elegant design and product filtering.",
        technologies: ["Liquid", "JavaScript", "SCSS"],
        demo: "https://prita-priyaasi.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 20,
        title: "Trust Basket",
        description: "Home and garden products store with trust-building elements and customer reviews.",
        technologies: ["Liquid", "JavaScript", "Shopify"],
        demo: "https://trustbeta.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 21,
        title: "SupFit",
        description: "Fitness and wellness products store with health-focused design.",
        technologies: ["Liquid", "JavaScript", "Shopify"],
        demo: "https://supfit-india.myshopify.com",
        company: "Mensa Brands"
      },
      {
        id: 22,
        title: "Ishin Global",
        description: "Global fashion store for Ishin with international shipping and multi-language support.",
        technologies: ["Liquid", "JavaScript", "Shopify API"],
        demo: "https://global.ishinfashions.com/en-us",
        company: "Mensa Brands"
      },
      {
        id: 23,
        title: "Bonkids",
        description: "Kids products store with playful design and parent-friendly features.",
        technologies: ["Liquid", "JavaScript", "Shopify"],
        demo: "https://bonkids.in/",
        company: "Mensa Brands"
      }
    ],
    socialLinks: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourusername",
      twitter: "https://twitter.com/yourusername",
      portfolio: "https://yourportfolio.com"
    }
  });
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  // In a real application, you would send an email or save to database
  console.log('Contact form submission:', { name, email, message });
  
  res.json({ 
    success: true, 
    message: 'Thank you for your message! I will get back to you soon.' 
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
