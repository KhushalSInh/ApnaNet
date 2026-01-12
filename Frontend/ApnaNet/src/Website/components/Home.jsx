// src/components/Home.jsx
const Home = () => {
     return (
          <div className="max-w-6xl mx-auto">
               {/* Hero Section */}
               <section className="text-center py-12 md:py-20">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                         Welcome to <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">pnaNet</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
                         Connect with friends, share moments, and stay close with those who matter most.
                         <br />
                         <span className="text-blue-500 font-semibold">"Apno se jude raho."</span>
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                         <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity">
                              Get Started
                         </button>
                         <button className="border-2 border-blue-500 text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors">
                              Learn More
                         </button>
                    </div>
               </section>

               {/* Preview Features */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                         <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                              <span className="text-2xl">💬</span>
                         </div>
                         <h3 className="text-xl font-bold mb-2">Real-time Chatting</h3>
                         <p className="text-gray-600">Instant messaging with friends and groups with read receipts</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg">
                         <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                              <span className="text-2xl">📱</span>
                         </div>
                         <h3 className="text-xl font-bold mb-2">Share Posts</h3>
                         <p className="text-gray-600">Share photos, videos, and updates with your network</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg">
                         <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                              <span className="text-2xl">👥</span>
                         </div>
                         <h3 className="text-xl font-bold mb-2">Social Features</h3>
                         <p className="text-gray-600">Like, comment, and share posts from friends</p>
                    </div>
               </div>
          </div>
     );
};

export default Home;