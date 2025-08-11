import React from 'react';
import { 
  MapPin, 
  Clock, 
  Calendar, 
  Users, 
  Star, 
  CheckCircle, 
  ArrowRight,
  Plane,
  Camera,
  Coffee,
  Mountain
} from 'lucide-react';

const PlanYourTrip: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 py-20 lg:py-32">
        {/* Background overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        
        {/* Hero content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Plan Your Perfect
            <span className="block text-blue-200">Iceland Adventure</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed mb-8">
            From the moment you land at Keflavík Airport to exploring Reykjavík's vibrant culture, 
            we'll help you create unforgettable memories in the Land of Fire and Ice. 
            Discover insider tips, must-see attractions, and seamless transportation options.
          </p>
          
          <button className="bg-white hover:bg-blue-50 text-blue-800 font-bold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-lg">
            Start Planning Now
            <ArrowRight className="inline-block ml-2 h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Welcome to Your Iceland Journey
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Iceland offers an extraordinary blend of natural wonders and modern Nordic culture that captivates every traveler. 
              Whether you're chasing the Northern Lights, soaking in geothermal hot springs, or exploring dramatic waterfalls and glaciers, 
              proper planning ensures you make the most of your time in this magical destination. Our comprehensive guide covers everything 
              from airport transfers to hidden gems, helping you navigate Iceland's unique landscape with confidence. From the bustling 
              streets of Reykjavík to the remote highlands, we'll show you how to experience the best of Iceland while traveling 
              comfortably and efficiently. Let us be your trusted companion in creating memories that will last a lifetime.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Trip Planning Service?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We make exploring Iceland effortless with expert guidance and seamless logistics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <MapPin className="h-6 w-6 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Expert Local Knowledge</h3>
              <p className="text-gray-600 leading-relaxed">
                Access insider tips and hidden gems known only to locals. Our team of Iceland experts 
                shares the best routes, timing, and experiences to maximize your adventure while avoiding tourist traps.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <Clock className="h-6 w-6 text-green-800" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Time-Saving Itineraries</h3>
              <p className="text-gray-600 leading-relaxed">
                Pre-planned routes optimized for different trip lengths and interests. Whether you have 3 days or 3 weeks, 
                we'll help you see the most spectacular sights without the stress of planning every detail.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-purple-800" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Personalized Recommendations</h3>
              <p className="text-gray-600 leading-relaxed">
                Tailored suggestions based on your interests, budget, and travel style. From adventure seekers to culture enthusiasts, 
                we customize every recommendation to match your perfect Iceland experience.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <Plane className="h-6 w-6 text-orange-800" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Seamless Transportation</h3>
              <p className="text-gray-600 leading-relaxed">
                Reliable airport transfers and transportation options throughout your journey. From the moment you land 
                to your departure, we ensure smooth, comfortable travel between all your destinations.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <Calendar className="h-6 w-6 text-red-800" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Seasonal Expertise</h3>
              <p className="text-gray-600 leading-relaxed">
                Year-round guidance for optimal timing of activities and attractions. We know when to chase waterfalls, 
                spot Northern Lights, or enjoy midnight sun adventures for the best possible experience.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle className="h-6 w-6 text-teal-800" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Stress-Free Planning</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete peace of mind with detailed guides, backup plans, and 24/7 support. Focus on enjoying your trip 
                while we handle the logistics and provide solutions for any unexpected situations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trip Planning Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Three simple steps to your perfect Iceland adventure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-800 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Tell Us Your Dreams</h3>
              <p className="text-gray-600 leading-relaxed">
                Share your interests, travel dates, and must-see destinations. Whether you're drawn to natural wonders, 
                cultural experiences, or adventure activities, we'll note every preference to craft your ideal itinerary.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center transform scale-110">
              <div className="w-16 h-16 bg-blue-800 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Get Your Custom Plan</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive a detailed, personalized itinerary with day-by-day recommendations, transportation options, 
                accommodation suggestions, and insider tips tailored specifically to your travel style and timeline.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-800 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Explore with Confidence</h3>
              <p className="text-gray-600 leading-relaxed">
                Embark on your Iceland journey with everything organized and support available whenever needed. 
                Enjoy stress-free travel knowing every detail has been thoughtfully planned for your comfort and enjoyment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Must-Visit Destinations
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover Iceland's most spectacular attractions and hidden gems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Destination 1 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <Mountain className="h-16 w-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Golden Circle</h3>
                <p className="text-gray-600 text-sm">
                  Experience Geysir, Gullfoss waterfall, and Þingvellir National Park in one unforgettable day trip.
                </p>
              </div>
            </div>

            {/* Destination 2 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                <Coffee className="h-16 w-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Blue Lagoon</h3>
                <p className="text-gray-600 text-sm">
                  Relax in Iceland's most famous geothermal spa with milky blue waters and rejuvenating silica mud.
                </p>
              </div>
            </div>

            {/* Destination 3 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                <Camera className="h-16 w-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Northern Lights</h3>
                <p className="text-gray-600 text-sm">
                  Chase the Aurora Borealis during winter months for one of nature's most spectacular light shows.
                </p>
              </div>
            </div>

            {/* Destination 4 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <MapPin className="h-16 w-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Reykjavík City</h3>
                <p className="text-gray-600 text-sm">
                  Explore the world's northernmost capital with its vibrant culture, museums, and Nordic cuisine.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Travelers Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real experiences from adventurers who trusted us with their Iceland journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "The trip planning service was incredible! Every recommendation was spot-on, and the airport transfer 
                was seamless. We saw more of Iceland in 5 days than we thought possible."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center mr-4">
                  <span className="text-blue-800 font-semibold">SM</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Sarah Mitchell</div>
                  <div className="text-gray-500 text-sm">Photography Enthusiast</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "As first-time visitors to Iceland, we were overwhelmed by options. This service created the perfect 
                itinerary for our family, including kid-friendly activities we never would have found ourselves."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center mr-4">
                  <span className="text-green-800 font-semibold">MJ</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Mark Johnson</div>
                  <div className="text-gray-500 text-sm">Family Traveler</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "The attention to detail was amazing. From restaurant recommendations to the best times to visit attractions, 
                everything was perfectly timed. Our Northern Lights tour was unforgettable!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center mr-4">
                  <span className="text-purple-800 font-semibold">AL</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Anna Lopez</div>
                  <div className="text-gray-500 text-sm">Adventure Seeker</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Iceland Adventure?
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8 leading-relaxed">
            Join thousands of travelers who have discovered the magic of Iceland with our expert planning service. 
            Your unforgettable journey begins with a single click.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white hover:bg-blue-50 text-blue-800 font-bold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300">
              Plan My Trip
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-800 font-bold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300">
              View Sample Itineraries
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlanYourTrip;