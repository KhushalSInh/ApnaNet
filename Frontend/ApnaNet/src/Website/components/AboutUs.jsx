// src/components/AboutUs.jsx
const AboutUs = () => {
     return (
          <div className="max-w-4xl mx-auto">
               <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">About Us</h1>

               <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">
                    <h2 className="text-2xl font-bold mb-4 text-blue-600">Our Mission</h2>
                    <p className="text-gray-700 text-lg mb-6">
                         At <span className="font-bold text-blue-500">pnaNet</span>, our mission is simple:
                         <span className="italic"> "Apno se jude raho."</span> - Stay connected with your loved ones.
                    </p>
                    <p className="text-gray-600">
                         We believe in creating meaningful connections in a digital world. Our platform is designed
                         to bring people closer, whether they're across the street or across the globe.
                    </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl">
                         <h3 className="text-xl font-bold mb-4">What We Offer</h3>
                         <ul className="space-y-3">
                              <li className="flex items-center">
                                   <span className="text-green-500 mr-2">✓</span>
                                   Secure and private communication
                              </li>
                              <li className="flex items-center">
                                   <span className="text-green-500 mr-2">✓</span>
                                   User-friendly interface
                              </li>
                              <li className="flex items-center">
                                   <span className="text-green-500 mr-2">✓</span>
                                   Free to use forever
                              </li>
                              <li className="flex items-center">
                                   <span className="text-green-500 mr-2">✓</span>
                                   No intrusive ads
                              </li>
                         </ul>
                    </div>

                    <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-xl">
                         <h3 className="text-xl font-bold mb-4">Our Values</h3>
                         <ul className="space-y-3">
                              <li className="flex items-center">
                                   <span className="text-blue-500 mr-2">•</span>
                                   Privacy first approach
                              </li>
                              <li className="flex items-center">
                                   <span className="text-blue-500 mr-2">•</span>
                                   Community building
                              </li>
                              <li className="flex items-center">
                                   <span className="text-blue-500 mr-2">•</span>
                                   Innovation with purpose
                              </li>
                              <li className="flex items-center">
                                   <span className="text-blue-500 mr-2">•</span>
                                   User empowerment
                              </li>
                         </ul>
                    </div>
               </div>

               <div className="mt-12 text-center">
                    <h3 className="text-2xl font-bold mb-4">Join Our Community</h3>
                    <p className="text-gray-600 mb-6">
                         Be part of a growing community that values real connections over likes and follows.
                    </p>
                    <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                         Create Your Account
                    </button>
               </div>
          </div>
     );
};

export default AboutUs;