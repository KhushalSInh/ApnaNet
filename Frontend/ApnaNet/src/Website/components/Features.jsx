// src/components/Features.jsx
const Features = () => {
     const features = [
          {
               icon: "💬",
               title: "Smart Chatting",
               description: "Group chats, media sharing, voice messages, and end-to-end encryption"
          },
          {
               icon: "📸",
               title: "Post & Stories",
               description: "Share photos, videos, and temporary stories that disappear in 24 hours"
          },
          {
               icon: "❤️",
               title: "Social Interactions",
               description: "Like, comment, share, and save posts from your friends and family"
          },
          {
               icon: "👤",
               title: "Profile Customization",
               description: "Create your unique profile with bio, profile picture, and cover photo"
          },
          {
               icon: "🔒",
               title: "Privacy Control",
               description: "Complete control over who sees your posts and personal information"
          },
          {
               icon: "📱",
               title: "Mobile First",
               description: "Optimized for all devices with responsive design and native app feel"
          }
     ];

     return (
          <div className="max-w-6xl mx-auto">
               <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">Features</h1>
               <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                    Discover all the amazing features that make pnaNet the perfect platform to stay connected
               </p>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                         <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                              <div className="text-3xl mb-4">{feature.icon}</div>
                              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                              <p className="text-gray-600">{feature.description}</p>
                         </div>
                    ))}
               </div>

               {/* Coming Soon Section */}
               <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl">
                    <h2 className="text-2xl font-bold mb-4">Coming Soon Features</h2>
                    <div className="flex flex-wrap gap-4">
                         <span className="bg-white px-4 py-2 rounded-full text-sm font-medium">Video Calls</span>
                         <span className="bg-white px-4 py-2 rounded-full text-sm font-medium">Marketplace</span>
                         <span className="bg-white px-4 py-2 rounded-full text-sm font-medium">Events</span>
                         <span className="bg-white px-4 py-2 rounded-full text-sm font-medium">Games</span>
                         <span className="bg-white px-4 py-2 rounded-full text-sm font-medium">Stories Archive</span>
                    </div>
               </div>
          </div>
     );
};

export default Features;