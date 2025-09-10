import React, { useState, useEffect } from 'react';
import { Star, Quote, MapPin, Briefcase, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Alex Chen',
      role: 'Senior Staff Engineer',
      company: 'Google',
      location: 'Mountain View, CA',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'Sysdesignprep transformed my approach to system design. The interactive canvas and real-time feedback helped me visualize complex architectures effortlessly.',
      rating: 5,
      highlight: 'Promoted to Staff Engineer'
    },
    {
      name: 'Maria Rodriguez',
      role: 'Principal Engineer',
      company: 'Meta',
      location: 'Menlo Park, CA',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'The AI-powered learning paths are incredible! I went from struggling with HLD concepts to confidently designing systems for billions of users.',
      rating: 5,
      highlight: '40% Salary Increase'
    },
    {
      name: 'David Kim',
      role: 'Senior SDE',
      company: 'Amazon',
      location: 'Seattle, WA',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'The mock interviews feature is a game-changer. Practicing with real FAANG engineers gave me the confidence to ace my Amazon interviews.',
      rating: 5,
      highlight: 'FAANG Success'
    },
    {
      name: 'Sarah Johnson',
      role: 'Tech Lead',
      company: 'Netflix',
      location: 'Los Gatos, CA',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'Sysdesignprep\'s approach to teaching HLD and LLD is brilliant. The gamification kept me engaged, and real-world projects prepared me for my Netflix interview.',
      rating: 5,
      highlight: 'Tech Lead Promotion'
    },
    {
      name: 'Raj Patel',
      role: 'Engineering Manager',
      company: 'Microsoft',
      location: 'Redmond, WA',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'As someone transitioning to management, Sysdesignprep helped me understand system design from a leadership perspective. The collaboration features are perfect for team learning.',
      rating: 5,
      highlight: 'Management Track'
    },
    {
      name: 'Emily Zhang',
      role: 'Senior Engineer',
      company: 'Apple',
      location: 'Cupertino, CA',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'The visual design studio is phenomenal! Drag-and-drop components with real-time scalability feedback made learning system design intuitive and fun.',
      rating: 5,
      highlight: 'Apple Innovation Team'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Responsive slides calculation
  useEffect(() => {
    const updateSlidesToShow = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setSlidesToShow(1); // Mobile: 1 slide
      } else if (width < 1024) {
        setSlidesToShow(2); // Tablet: 2 slides
      } else {
        setSlidesToShow(3); // Desktop: 3 slides
      }
    };

    updateSlidesToShow();
    window.addEventListener('resize', updateSlidesToShow);
    return () => window.removeEventListener('resize', updateSlidesToShow);
  }, []);

  // Autoplay functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const maxIndex = Math.max(0, testimonials.length - slidesToShow);
        return prevIndex >= maxIndex ? 0 : prevIndex + 1;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slidesToShow, testimonials.length]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = Math.max(0, testimonials.length - slidesToShow);
      return prevIndex >= maxIndex ? 0 : prevIndex + 1;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = Math.max(0, testimonials.length - slidesToShow);
      return prevIndex <= 0 ? maxIndex : prevIndex - 1;
    });
  };

  const goToSlide = (index) => {
    const maxIndex = Math.max(0, testimonials.length - slidesToShow);
    const validIndex = Math.min(index, maxIndex);
    setCurrentIndex(validIndex);
  };

  const maxDots = Math.max(1, testimonials.length - slidesToShow + 1);

  return (
      <section className="py-8 md:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8 md:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
              Success Stories
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear from engineers who transformed their careers with Sysdesignprep
            </p>
          </div>

          {/* Carousel Container */}
          <div
              className="relative mb-8 md:mb-12 lg:mb-16"
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
          >
            {/* Carousel Wrapper */}
            <div className="overflow-hidden rounded-xl">
              <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateX(-${currentIndex * (100 / slidesToShow)}%)`,
                  }}
              >
                {testimonials.map((testimonial, index) => (
                    <div
                        key={index}
                        className="px-2 md:px-4 flex-shrink-0"
                        style={{
                          width: slidesToShow === 1 ? '100%' :
                              slidesToShow === 2 ? '50%' :
                                  '33.333333%'
                        }}
                    >
                      <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 sm:p-6 lg:p-8 flex flex-col justify-between min-h-[380px] md:min-h-[420px] lg:min-h-[450px] border border-gray-100">
                        {/* Quote and Content */}
                        <div className="flex-1">
                          <div className="flex justify-center mb-3 md:mb-4">
                            <div className="bg-emerald-50 p-2 rounded-full">
                              <Quote className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 text-emerald-600" />
                            </div>
                          </div>

                          <div className="flex justify-center mb-3 md:mb-4">
                            {[...Array(testimonial.rating)].map((_, i) => (
                                <Star key={i} className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-yellow-400 fill-current mx-0.5" />
                            ))}
                          </div>

                          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-700 text-center leading-relaxed mb-4 md:mb-6">
                            "{testimonial.content}"
                          </p>
                        </div>

                        {/* Profile */}
                        <div className="text-center">
                          <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full object-cover mx-auto mb-2 md:mb-3 ring-2 ring-emerald-100"
                          />
                          <h4 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-1 md:mb-2">
                            {testimonial.name}
                          </h4>

                          <div className="flex items-center justify-center text-gray-600 mb-1 md:mb-2">
                            <Briefcase className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 flex-shrink-0" />
                            <span className="text-xs sm:text-sm md:text-base">
                          {testimonial.role}
                        </span>
                          </div>

                          <div className="flex items-center justify-center text-gray-600 mb-1 md:mb-2">
                        <span className="text-xs sm:text-sm md:text-base font-medium text-blue-600">
                          {testimonial.company}
                        </span>
                          </div>

                          <div className="flex items-center justify-center text-gray-500 mb-2 md:mb-3">
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 flex-shrink-0" />
                            <span className="text-xs sm:text-sm">
                          {testimonial.location}
                        </span>
                          </div>

                          <span className="inline-flex items-center bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium border border-emerald-200">
                        ✨ {testimonial.highlight}
                      </span>
                        </div>
                      </div>
                    </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows - Hidden on mobile */}
            <button
                onClick={prevSlide}
                className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 shadow-lg rounded-full p-2 lg:p-3 transition-all duration-300 hover:shadow-xl z-10 group"
                aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 lg:h-6 lg:w-6 text-gray-600 group-hover:text-emerald-600" />
            </button>

            <button
                onClick={nextSlide}
                className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 shadow-lg rounded-full p-2 lg:p-3 transition-all duration-300 hover:shadow-xl z-10 group"
                aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 lg:h-6 lg:w-6 text-gray-600 group-hover:text-emerald-600" />
            </button>
          </div>

          {/* Dots Indicators */}
          <div className="flex justify-center space-x-2 mb-8 md:mb-12">
            {Array.from({ length: maxDots }).map((_, index) => (
                <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                        index === currentIndex
                            ? 'bg-emerald-600 scale-125'
                            : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                />
            ))}
          </div>

          {/* Stats Section */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="px-4 sm:px-6 lg:px-8 py-6 md:py-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
                <div className="text-center group">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-emerald-600 mb-1 md:mb-2 group-hover:scale-110 transition-transform duration-300">
                    4.9/5
                  </div>
                  <div className="text-xs sm:text-sm md:text-base text-gray-600 font-medium">
                    Average Rating
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Based on 10K+ reviews
                  </div>
                </div>

                <div className="text-center group sm:border-x border-gray-200 sm:px-4 md:px-6">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-teal-600 mb-1 md:mb-2 group-hover:scale-110 transition-transform duration-300">
                    10K+
                  </div>
                  <div className="text-xs sm:text-sm md:text-base text-gray-600 font-medium">
                    Success Stories
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Engineers placed at top companies
                  </div>
                </div>

                <div className="text-center group">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-1 md:mb-2 group-hover:scale-110 transition-transform duration-300">
                    95%
                  </div>
                  <div className="text-xs sm:text-sm md:text-base text-gray-600 font-medium">
                    Job Success Rate
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Within 6 months of completion
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-8 md:mt-12">
            <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6">
              Join thousands of successful engineers who transformed their careers
            </p>
            <button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              Start Your Journey Today
            </button>
          </div>
        </div>
      </section>
  );
};

export default Testimonials;