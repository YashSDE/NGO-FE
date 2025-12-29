// import React, { useState, useEffect, useRef } from 'react';
// import { ChevronLeft, ChevronRight, Users, MapPin, Heart, TrendingUp } from 'lucide-react';

// const NGOCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);
//   const [isDragging, setIsDragging] = useState(false);
//   const [startX, setStartX] = useState(0);
//   const [scrollLeft, setScrollLeft] = useState(0);
//   const carouselRef = useRef(null);

//   const ngoStories = [
//     {
//       id: 1,
//       name: "Rural Education Foundation",
//       category: "Education",
//       image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=500&fit=crop",
//       description: "Building pathways to learning in remote villages where books were once a distant dream, now fostering hope for thousands of children.",
//       highlights: [
//         { icon: Users, text: "Empowering 40,000+ families annually" },
//         { icon: MapPin, text: "Active in 120+ remote villages" },
//         { icon: Heart, text: "Community-led programs" },
//         { icon: TrendingUp, text: "98% program sustainability rate" }
//       ]
//     },
//     {
//       id: 2,
//       name: "Women's Health Collective",
//       category: "Healthcare",
//       image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&h=500&fit=crop",
//       description: "Bringing dignity and care to maternal health in underserved communities, one compassionate visit at a time.",
//       highlights: [
//         { icon: Users, text: "Supporting 25,000+ mothers yearly" },
//         { icon: MapPin, text: "Reaching 80+ districts" },
//         { icon: Heart, text: "Culturally sensitive care" },
//         { icon: TrendingUp, text: "85% reduction in maternal complications" }
//       ]
//     },
//     {
//       id: 3,
//       name: "Sustainable Livelihoods Initiative",
//       category: "Economic Development",
//       image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=500&fit=crop",
//       description: "Cultivating resilience through skill-building and micro-enterprises, helping communities thrive on their own terms.",
//       highlights: [
//         { icon: Users, text: "Training 15,000+ artisans and farmers" },
//         { icon: MapPin, text: "Present in 9 states" },
//         { icon: Heart, text: "Fair trade partnerships" },
//         { icon: TrendingUp, text: "300% average income increase" }
//       ]
//     },
//     {
//       id: 4,
//       name: "Clean Water Alliance",
//       category: "Environment",
//       image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=500&fit=crop",
//       description: "Transforming lives through access to clean water, restoring health and dignity to communities forgotten by infrastructure.",
//       highlights: [
//         { icon: Users, text: "Serving 200,000+ people daily" },
//         { icon: MapPin, text: "350+ water points established" },
//         { icon: Heart, text: "Community maintenance model" },
//         { icon: TrendingUp, text: "Zero waterborne disease in target areas" }
//       ]
//     },
//     {
//       id: 5,
//       name: "Child Protection Network",
//       category: "Child Welfare",
//       image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=500&fit=crop",
//       description: "Creating safe spaces where every child can heal, learn, and dream without fear, rebuilding futures one story at a time.",
//       highlights: [
//         { icon: Users, text: "Protecting 8,000+ vulnerable children" },
//         { icon: MapPin, text: "Operating 45 safe homes" },
//         { icon: Heart, text: "Trauma-informed care" },
//         { icon: TrendingUp, text: "92% successful family reunification" }
//       ]
//     }
//   ];

//   useEffect(() => {
//     if (!isHovered && !isDragging) {
//       const interval = setInterval(() => {
//         setCurrentIndex((prev) => (prev + 1) % ngoStories.length);
//       }, 6000);
//       return () => clearInterval(interval);
//     }
//   }, [isHovered, isDragging, ngoStories.length]);

//   const handlePrev = () => {
//     setCurrentIndex((prev) => (prev - 1 + ngoStories.length) % ngoStories.length);
//   };

//   const handleNext = () => {
//     setCurrentIndex((prev) => (prev + 1) % ngoStories.length);
//   };

//   const handleMouseDown = (e) => {
//     setIsDragging(true);
//     setStartX(e.pageX - carouselRef.current.offsetLeft);
//     setScrollLeft(carouselRef.current.scrollLeft);
//   };

//   const handleMouseMove = (e) => {
//     if (!isDragging) return;
//     e.preventDefault();
//     const x = e.pageX - carouselRef.current.offsetLeft;
//     const walk = (x - startX) * 2;
//     carouselRef.current.scrollLeft = scrollLeft - walk;
//   };

//   const handleMouseUp = () => {
//     setIsDragging(false);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 relative overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-radial from-indigo-900/20 via-transparent to-transparent opacity-40"></div>
      
//       <div className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16 space-y-4">
//             <h1 className="text-5xl md:text-6xl font-light text-white tracking-tight">
//               Stories That Move Communities Forward
//             </h1>
//             <p className="text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
//               Each organization represents a journey of care, resilience, and impact.
//             </p>
//           </div>

//           <div className="relative" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
//             <button
//               onClick={handlePrev}
//               className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-4 rounded-full transition-all duration-500 opacity-0 hover:opacity-100 group-hover:opacity-70"
//               aria-label="Previous story"
//             >
//               <ChevronLeft className="w-6 h-6 text-white" />
//             </button>

//             <div
//               ref={carouselRef}
//               className="overflow-hidden cursor-grab active:cursor-grabbing"
//               onMouseDown={handleMouseDown}
//               onMouseMove={handleMouseMove}
//               onMouseUp={handleMouseUp}
//               onMouseLeave={handleMouseUp}
//             >
//               <div
//                 className="flex transition-transform duration-1000 ease-out"
//                 style={{ transform: `translateX(-${currentIndex * 100}%)` }}
//               >
//                 {ngoStories.map((ngo, index) => (
//                   <div key={ngo.id} className="min-w-full px-4">
//                     <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 hover:-translate-y-1 flex flex-col lg:flex-row max-w-6xl mx-auto">
//                       <div className="lg:w-1/2 relative overflow-hidden group/image">
//                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent z-10"></div>
//                         <img
//                           src={ngo.image}
//                           alt={ngo.name}
//                           className="w-full h-80 lg:h-full object-cover transition-transform duration-700 group-hover/image:scale-105"
//                         />
//                       </div>

//                       <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center space-y-6">
//                         <div className="flex items-center gap-4">
//                           <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center">
//                             <Heart className="w-6 h-6 text-indigo-300" />
//                           </div>
//                           <div className="flex-1">
//                             <h3 className="text-2xl font-medium text-white">{ngo.name}</h3>
//                             <span className="inline-block mt-2 px-3 py-1 bg-indigo-500/20 text-indigo-200 rounded-full text-sm">
//                               {ngo.category}
//                             </span>
//                           </div>
//                         </div>

//                         <p className="text-xl text-slate-200 leading-relaxed font-light">
//                           {ngo.description}
//                         </p>

//                         <div className="space-y-3">
//                           {ngo.highlights.map((highlight, idx) => (
//                             <div key={idx} className="flex items-start gap-3 bg-slate-700/30 rounded-lg p-3 backdrop-blur-sm">
//                               <highlight.icon className="w-5 h-5 text-indigo-300 mt-0.5 flex-shrink-0" />
//                               <span className="text-slate-200 text-sm">{highlight.text}</span>
//                             </div>
//                           ))}
//                         </div>

//                         <button className="self-start mt-4 text-indigo-300 hover:text-indigo-200 transition-colors duration-300 flex items-center gap-2 group/btn">
//                           <span className="border-b border-indigo-300/50 group-hover/btn:border-indigo-200">
//                             Learn Their Story
//                           </span>
//                           <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <button
//               onClick={handleNext}
//               className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-4 rounded-full transition-all duration-500 opacity-0 hover:opacity-100 group-hover:opacity-70"
//               aria-label="Next story"
//             >
//               <ChevronRight className="w-6 h-6 text-white" />
//             </button>
//           </div>

//           <div className="flex justify-center gap-2 mt-12">
//             {ngoStories.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrentIndex(index)}
//                 className={`h-1.5 rounded-full transition-all duration-500 ${
//                   index === currentIndex ? 'w-12 bg-indigo-400' : 'w-1.5 bg-slate-600 hover:bg-slate-500'
//                 }`}
//                 aria-label={`Go to story ${index + 1}`}
//               />
//             ))}
//           </div>

//           <div className="text-center mt-16">
//             <button className="px-8 py-4 border-2 border-indigo-400/50 text-indigo-200 rounded-full hover:bg-indigo-500/10 hover:border-indigo-300 transition-all duration-300 backdrop-blur-sm">
//               Meet All Our NGO Partners
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NGOCarousel;


import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Users, MapPin, Heart, TrendingUp } from 'lucide-react';

const NGOCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const carouselRef = useRef(null);

  const ngoStories = [
    {
      id: 1,
      name: "Mahipatsinh Foundation",
      category: "Education",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=500&fit=crop",
      description: "Building pathways to learning in remote villages where books were once a distant dream, now fostering hope for thousands of children.",
      highlights: [
        { icon: Users, text: "Empowering 40,000+ families annually" },
        { icon: MapPin, text: "Active in 120+ remote villages" },
        { icon: Heart, text: "Community-led programs" },
        { icon: TrendingUp, text: "98% program sustainability rate" }
      ]
    },
    {
      id: 2,
      name: "Women's Health Collective",
      category: "Healthcare",
      image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&h=500&fit=crop",
      description: "Bringing dignity and care to maternal health in underserved communities, one compassionate visit at a time.",
      highlights: [
        { icon: Users, text: "Supporting 25,000+ mothers yearly" },
        { icon: MapPin, text: "Reaching 80+ districts" },
        { icon: Heart, text: "Culturally sensitive care" },
        { icon: TrendingUp, text: "85% reduction in maternal complications" }
      ]
    },
    {
      id: 3,
      name: "Sustainable Livelihoods Initiative",
      category: "Economic Development",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=500&fit=crop",
      description: "Cultivating resilience through skill-building and micro-enterprises, helping communities thrive on their own terms.",
      highlights: [
        { icon: Users, text: "Training 15,000+ artisans and farmers" },
        { icon: MapPin, text: "Present in 9 states" },
        { icon: Heart, text: "Fair trade partnerships" },
        { icon: TrendingUp, text: "300% average income increase" }
      ]
    },
    {
      id: 4,
      name: "Clean Water Alliance",
      category: "Environment",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=500&fit=crop",
      description: "Transforming lives through access to clean water, restoring health and dignity to communities forgotten by infrastructure.",
      highlights: [
        { icon: Users, text: "Serving 200,000+ people daily" },
        { icon: MapPin, text: "350+ water points established" },
        { icon: Heart, text: "Community maintenance model" },
        { icon: TrendingUp, text: "Zero waterborne disease in target areas" }
      ]
    },
    {
      id: 5,
      name: "Child Protection Network",
      category: "Child Welfare",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=500&fit=crop",
      description: "Creating safe spaces where every child can heal, learn, and dream without fear, rebuilding futures one story at a time.",
      highlights: [
        { icon: Users, text: "Protecting 8,000+ vulnerable children" },
        { icon: MapPin, text: "Operating 45 safe homes" },
        { icon: Heart, text: "Trauma-informed care" },
        { icon: TrendingUp, text: "92% successful family reunification" }
      ]
    },
    {
      id: 6,
      name: "Digital Literacy Initiative",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=500&fit=crop",
      description: "Bridging the digital divide by empowering rural youth with technology skills, opening doors to opportunities once beyond reach.",
      highlights: [
        { icon: Users, text: "Training 12,000+ youth annually" },
        { icon: MapPin, text: "50+ digital centers across India" },
        { icon: Heart, text: "Free skill certification programs" },
        { icon: TrendingUp, text: "78% employment rate post-training" }
      ]
    },
    {
      id: 7,
      name: "Elderly Care Foundation",
      category: "Senior Welfare",
      image: "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=800&h=500&fit=crop",
      description: "Restoring dignity and companionship to abandoned elders, creating communities where aging is honored with grace and respect.",
      highlights: [
        { icon: Users, text: "Caring for 3,500+ senior citizens" },
        { icon: MapPin, text: "20 care homes nationwide" },
        { icon: Heart, text: "Medical & emotional support" },
        { icon: TrendingUp, text: "100% healthcare coverage" }
      ]
    },
    {
      id: 8,
      name: "Farmers' Collective Alliance",
      category: "Agriculture",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=500&fit=crop",
      description: "Empowering smallholder farmers through organic practices and fair market access, cultivating sustainable futures for rural communities.",
      highlights: [
        { icon: Users, text: "Supporting 50,000+ farming families" },
        { icon: MapPin, text: "Active in 15 agricultural states" },
        { icon: Heart, text: "Organic farming transition support" },
        { icon: TrendingUp, text: "250% income boost on average" }
      ]
    },
    {
      id: 9,
      name: "Mental Health Warriors",
      category: "Mental Health",
      image: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?w=800&h=500&fit=crop",
      description: "Breaking stigma and providing accessible counseling in underserved areas, healing minds and rebuilding hope one conversation at a time.",
      highlights: [
        { icon: Users, text: "Counseling 18,000+ individuals yearly" },
        { icon: MapPin, text: "Presence in 200+ communities" },
        { icon: Heart, text: "Free therapy sessions" },
        { icon: TrendingUp, text: "89% positive outcome rate" }
      ]
    },
    {
      id: 10,
      name: "Wildlife Preservation Trust",
      category: "Conservation",
      image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&h=500&fit=crop",
      description: "Protecting endangered species and their habitats while empowering local communities as guardians of nature's treasures.",
      highlights: [
        { icon: Users, text: "Engaging 5,000+ community volunteers" },
        { icon: MapPin, text: "15 wildlife corridors protected" },
        { icon: Heart, text: "Human-wildlife conflict resolution" },
        { icon: TrendingUp, text: "40% population increase in protected species" }
      ]
    },
    {
      id: 11,
      name: "Disaster Relief Network",
      category: "Emergency Response",
      image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=500&fit=crop",
      description: "First responders in times of crisis, providing immediate relief and long-term rehabilitation to communities devastated by disasters.",
      highlights: [
        { icon: Users, text: "Aided 100,000+ disaster-affected people" },
        { icon: MapPin, text: "Rapid response in 25+ states" },
        { icon: Heart, text: "24/7 emergency helpline" },
        { icon: TrendingUp, text: "Average 48-hour response time" }
      ]
    },
    {
      id: 12,
      name: "Tribal Empowerment Society",
      category: "Indigenous Rights",
      image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&h=500&fit=crop",
      description: "Preserving indigenous cultures while ensuring tribal communities have access to education, healthcare, and their rightful resources.",
      highlights: [
        { icon: Users, text: "Serving 30,000+ tribal families" },
        { icon: MapPin, text: "Working in 8 tribal-majority regions" },
        { icon: Heart, text: "Cultural preservation programs" },
        { icon: TrendingUp, text: "95% land rights cases won" }
      ]
    },
    {
      id: 13,
      name: "Urban Homeless Support",
      category: "Homelessness",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=500&fit=crop",
      description: "Restoring dignity to street dwellers through shelter, skill training, and rehabilitation, transforming lives from streets to stability.",
      highlights: [
        { icon: Users, text: "Rehabilitating 6,000+ individuals yearly" },
        { icon: MapPin, text: "Shelters in 12 major cities" },
        { icon: Heart, text: "Integrated rehabilitation programs" },
        { icon: TrendingUp, text: "72% successful reintegration rate" }
      ]
    },
    {
      id: 14,
      name: "Nutrition & Wellness Center",
      category: "Health & Nutrition",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=500&fit=crop",
      description: "Fighting malnutrition through community kitchens and health education, nourishing bodies and minds in vulnerable populations.",
      highlights: [
        { icon: Users, text: "Feeding 25,000+ children daily" },
        { icon: MapPin, text: "Operating across 100+ locations" },
        { icon: Heart, text: "Nutrition awareness campaigns" },
        { icon: TrendingUp, text: "60% reduction in malnutrition cases" }
      ]
    },
    {
      id: 15,
      name: "Renewable Energy Cooperative",
      category: "Clean Energy",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=500&fit=crop",
      description: "Illuminating remote villages with solar power, creating energy independence and sustainable livelihoods for off-grid communities.",
      highlights: [
        { icon: Users, text: "Powering 10,000+ rural households" },
        { icon: MapPin, text: "Solar installations in 200+ villages" },
        { icon: Heart, text: "Community ownership model" },
        { icon: TrendingUp, text: "80% reduction in energy costs" }
      ]
    },
    {
      id: 16,
      name: "Legal Aid Foundation",
      category: "Justice & Rights",
      image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=800&h=500&fit=crop",
      description: "Ensuring justice is accessible to all, providing free legal support to marginalized communities fighting for their rights.",
      highlights: [
        { icon: Users, text: "Representing 15,000+ cases annually" },
        { icon: MapPin, text: "Legal clinics in 50+ districts" },
        { icon: Heart, text: "Pro bono legal services" },
        { icon: TrendingUp, text: "85% case success rate" }
      ]
    },
    {
      id: 17,
      name: "Youth Leadership Academy",
      category: "Youth Development",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop",
      description: "Nurturing the next generation of changemakers through leadership training, turning passion into purposeful action.",
      highlights: [
        { icon: Users, text: "Mentoring 8,000+ young leaders" },
        { icon: MapPin, text: "Programs in 30+ cities" },
        { icon: Heart, text: "Scholarship & mentorship programs" },
        { icon: TrendingUp, text: "500+ social enterprises launched" }
      ]
    },
    {
      id: 18,
      name: "Artisan Revival Project",
      category: "Craft & Heritage",
      image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&h=500&fit=crop",
      description: "Reviving dying traditional crafts and connecting artisans to global markets, preserving heritage while ensuring economic viability.",
      highlights: [
        { icon: Users, text: "Supporting 5,000+ traditional artisans" },
        { icon: MapPin, text: "Craft clusters in 20+ regions" },
        { icon: Heart, text: "Fair trade market linkages" },
        { icon: TrendingUp, text: "400% income growth for artisans" }
      ]
    },
    {
      id: 19,
      name: "Sanitation Revolution",
      category: "WASH",
      image: "https://images.unsplash.com/photo-1511406361295-0a1ff814c0ce?w=800&h=500&fit=crop",
      description: "Transforming public health through community-led sanitation initiatives, bringing dignity and disease prevention to every doorstep.",
      highlights: [
        { icon: Users, text: "Building toilets for 50,000+ families" },
        { icon: MapPin, text: "Active in 150+ open-defecation villages" },
        { icon: Heart, text: "Behavior change campaigns" },
        { icon: TrendingUp, text: "100% open-defecation free zones created" }
      ]
    },
    {
      id: 20,
      name: "Animal Welfare Society",
      category: "Animal Rights",
      image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=500&fit=crop",
      description: "Rescuing, rehabilitating, and rehoming stray animals while promoting compassionate coexistence between humans and animals.",
      highlights: [
        { icon: Users, text: "Treating 10,000+ animals annually" },
        { icon: MapPin, text: "Shelters in 15 cities" },
        { icon: Heart, text: "Free veterinary services" },
        { icon: TrendingUp, text: "8,000+ successful adoptions" }
      ]
    },
    {
      id: 21,
      name: "Migrant Workers Support",
      category: "Labor Rights",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&h=500&fit=crop",
      description: "Standing with migrant workers to ensure fair wages, safe conditions, and dignity in their labor, one worker at a time.",
      highlights: [
        { icon: Users, text: "Advocating for 100,000+ migrant workers" },
        { icon: MapPin, text: "Support centers in 25+ cities" },
        { icon: Heart, text: "Legal & financial literacy programs" },
        { icon: TrendingUp, text: "70% wage dispute resolution success" }
      ]
    },
    {
      id: 22,
      name: "Cultural Heritage Foundation",
      category: "Heritage Preservation",
      image: "https://images.unsplash.com/photo-1604881991720-f91add269bed?w=800&h=500&fit=crop",
      description: "Safeguarding India's rich cultural legacy through restoration, documentation, and community engagement with living heritage.",
      highlights: [
        { icon: Users, text: "Engaging 20,000+ heritage volunteers" },
        { icon: MapPin, text: "Restoring 50+ heritage sites" },
        { icon: Heart, text: "Heritage walks & awareness programs" },
        { icon: TrendingUp, text: "35 sites awarded protected status" }
      ]
    }
  ];

  useEffect(() => {
    if (!isHovered && !isDragging) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % ngoStories.length);
      }, 4500);
      return () => clearInterval(interval);
    }
  }, [isHovered, isDragging, ngoStories.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + ngoStories.length) % ngoStories.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % ngoStories.length);
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeft(carouselRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!touchStart) return;
    const touchEnd = e.touches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
      setTouchStart(0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-indigo-900/20 via-transparent to-transparent opacity-40"></div>
      
      <div className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-5xl md:text-6xl font-light text-white tracking-tight">
              Stories That Move Communities Forward
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
              Each organization represents a journey of care, resilience, and impact.
            </p>
          </div>

          <div className="relative group" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 z-20 bg-white/90 hover:bg-white backdrop-blur-sm p-3 lg:p-4 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl hover:scale-110"
              aria-label="Previous story"
            >
              <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6 text-slate-900" />
            </button>

            <div
              ref={carouselRef}
              className="overflow-hidden cursor-grab active:cursor-grabbing"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
            >
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {ngoStories.map((ngo, index) => (
                  <div key={ngo.id} className="min-w-full px-4">
                    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 hover:-translate-y-1 flex flex-col lg:flex-row max-w-6xl mx-auto">
                      <div className="lg:w-1/2 relative overflow-hidden group/image">
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent z-10"></div>
                        <img
                          src={ngo.image}
                          alt={ngo.name}
                          className="w-full h-80 lg:h-full object-cover transition-transform duration-700 group-hover/image:scale-105"
                        />
                      </div>

                      <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center space-y-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                            <Heart className="w-6 h-6 text-indigo-300" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-medium text-white">{ngo.name}</h3>
                            <span className="inline-block mt-2 px-3 py-1 bg-indigo-500/20 text-indigo-200 rounded-full text-sm">
                              {ngo.category}
                            </span>
                          </div>
                        </div>

                        <p className="text-xl text-slate-200 leading-relaxed font-light">
                          {ngo.description}
                        </p>

                        <div className="space-y-3">
                          {ngo.highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-start gap-3 bg-slate-700/30 rounded-lg p-3 backdrop-blur-sm">
                              <highlight.icon className="w-5 h-5 text-indigo-300 mt-0.5 flex-shrink-0" />
                              <span className="text-slate-200 text-sm">{highlight.text}</span>
                            </div>
                          ))}
                        </div>

                        <button className="self-start mt-4 text-indigo-300 hover:text-indigo-200 transition-colors duration-300 flex items-center gap-2 group/btn">
                          <span className="border-b border-indigo-300/50 group-hover/btn:border-indigo-200">
                            Learn Their Story
                          </span>
                          <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 z-20 bg-white/90 hover:bg-white backdrop-blur-sm p-3 lg:p-4 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-lg hover:shadow-xl hover:scale-110"
              aria-label="Next story"
            >
              <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 text-slate-900" />
            </button>
          </div>

          

          <div className="text-center mt-16">
            <button className="px-8 py-4 border-2 border-indigo-400/50 text-indigo-200 rounded-full hover:bg-indigo-500/10 hover:border-indigo-300 transition-all duration-300 backdrop-blur-sm">
              Meet All Our NGO Partners
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NGOCarousel;