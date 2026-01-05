import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Award, Leaf, Target, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About shree Dryfruits</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Bringing nature's finest treasures to your doorstep since our inception.
            Quality, authenticity, and customer satisfaction are at the heart of everything we do.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                shree Dryfruits was founded with a simple mission: to provide premium quality
                dryfruits and nuts sourced directly from the best farms around the world. We
                believe that everyone deserves access to healthy, natural, and delicious products.
              </p>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                Our journey began with a passion for wholesome nutrition and has grown into a
                trusted name for thousands of families across India. Every product we offer is
                carefully selected, tested, and packaged to ensure it meets our high standards.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                We work directly with farmers and suppliers who share our commitment to quality
                and sustainability, ensuring that every bite you take is both delicious and
                responsibly sourced.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=800&h=600&fit=crop"
                alt="Our story"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">What makes us different</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Quality First</h3>
              <p className="text-gray-600 leading-relaxed">
                We never compromise on quality. Every product is handpicked and tested to
                ensure it meets our stringent quality standards.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">100% Natural</h3>
              <p className="text-gray-600 leading-relaxed">
                No artificial preservatives, colors, or additives. Just pure, natural goodness
                the way nature intended.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Customer Focused</h3>
              <p className="text-gray-600 leading-relaxed">
                Your satisfaction is our priority. We're here to serve you with the best
                products and exceptional service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-600">The shree Dryfruits advantage</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-amber-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Premium Quality</h3>
                <p className="text-gray-600">
                  Only the finest products make it to our shelves, ensuring you get the best
                  every time.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Globe className="w-6 h-6 text-amber-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Global Sourcing</h3>
                <p className="text-gray-600">
                  We source from the best farms worldwide to bring you authentic flavors from
                  every corner of the globe.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-amber-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Direct Sourcing</h3>
                <p className="text-gray-600">
                  By working directly with farmers, we ensure fair prices and maintain the
                  highest quality standards.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h3>
                <p className="text-gray-600">
                  Quick and secure shipping ensures your products reach you fresh and on time.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Secure Packaging</h3>
                <p className="text-gray-600">
                  Premium packaging protects your products during transit and keeps them fresh.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Support</h3>
                <p className="text-gray-600">
                  Our team is always ready to help you with any questions or concerns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Commitment</h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              We are committed to providing you with the finest quality dryfruits and nuts,
              sourced ethically and delivered with care. Our promise is to maintain the highest
              standards in everything we do, from sourcing to packaging to customer service.
            </p>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Every product you purchase from us supports sustainable farming practices and
              helps create better livelihoods for farmers around the world.
            </p>
            <Link
              to="/products"
              className="inline-block bg-amber-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-700 transition"
            >
              Explore Our Products
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-amber-600 mb-2">10K+</div>
              <div className="text-gray-600 text-lg">Happy Customers</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-amber-600 mb-2">50+</div>
              <div className="text-gray-600 text-lg">Products</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-amber-600 mb-2">15+</div>
              <div className="text-gray-600 text-lg">Countries</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-amber-600 mb-2">100%</div>
              <div className="text-gray-600 text-lg">Quality Assured</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
