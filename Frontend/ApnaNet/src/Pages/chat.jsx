import React, { useState } from 'react';
import { MessageCircle, Users, Settings, LogOut, Image, Paperclip, Send, Check, CheckCheck } from 'lucide-react';

const ApnaChat = () => {
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'Rahul',
      text: 'Hey! Did you check the new dashboard design? I\'ve updated the components to follow the latest design system.',
      time: '10:24 AM',
      isMe: false
    },
    {
      id: 2,
      sender: 'You',
      text: 'Yes, it looks amazing! The primary colors and the dark mode support are very professional. Great job on the layout.',
      time: '10:26 AM',
      isMe: true
    },
    {
      id: 3,
      sender: 'Rahul',
      text: 'Agreed. Let me know if you need the source files for the export.',
      time: '10:28 AM',
      isMe: false
    },
    {
      id: 4,
      sender: 'You',
      text: 'I\'ll take a look at them now. Send them over!',
      time: '10:30 AM',
      isMe: true
    }
  ]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const newMsg = {
      id: messages.length + 1,
      sender: 'You',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    
    setMessages([...messages, newMsg]);
    setNewMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100">
      {/* Left Sidebar - ApnaChat */}
      <div className="w-64 bg-gray-800 flex flex-col border-r border-gray-700">
        <div className="p-5">
          <h1 className="text-xl font-bold text-indigo-400">ApnaChat</h1>
          <p className="text-xs text-indigo-300 mt-1 flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Premium User
          </p>
        </div>
        
        <nav className="flex-1 px-3">
          <div className="space-y-1">
            <a href="#" className="flex items-center px-3 py-2 text-sm rounded-lg bg-indigo-600 text-white">
              <MessageCircle className="w-4 h-4 mr-3" />
              Messages
            </a>
            <a href="#" className="flex items-center px-3 py-2 text-sm rounded-lg text-gray-300 hover:bg-gray-700">
              <Users className="w-4 h-4 mr-3" />
              Contacts
            </a>
            <a href="#" className="flex items-center px-3 py-2 text-sm rounded-lg text-gray-300 hover:bg-gray-700">
              <Settings className="w-4 h-4 mr-3" />
              Settings
            </a>
          </div>
        </nav>
        
        <div className="p-4 border-t border-gray-700">
          <button className="flex items-center text-sm text-gray-400 hover:text-gray-200 w-full">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-gray-700 bg-gray-800">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
              <span className="text-lg font-medium">R</span>
            </div>
            <div className="ml-3">
              <h2 className="font-medium">Rahul</h2>
              <p className="text-xs text-green-400 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                Online
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-900">
          <div className="text-center mb-4">
            <span className="text-xs text-gray-500 bg-gray-800 px-3 py-1 rounded-full">TODAY</span>
          </div>
          
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md ${msg.isMe ? 'order-2' : ''}`}>
                {!msg.isMe && (
                  <p className="text-xs text-gray-400 mb-1">{msg.sender}</p>
                )}
                <div className={`rounded-2xl px-4 py-2 ${
                  msg.isMe 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : 'bg-gray-700 text-gray-100 rounded-bl-none'
                }`}>
                  <p className="text-sm">{msg.text}</p>
                </div>
                <div className={`flex items-center mt-1 text-xs text-gray-400 ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                  <span>{msg.time}</span>
                  {msg.isMe && (
                    <span className="ml-1">
                      <CheckCheck className="w-3 h-3 text-indigo-400" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="px-6 py-4 border-t border-gray-700 bg-gray-800">
          <div className="flex items-center space-x-2">
            <button className="text-gray-400 hover:text-indigo-400 transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <button className="text-gray-400 hover:text-indigo-400 transition-colors">
              <Image className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1 bg-gray-700 text-gray-100 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button 
              onClick={handleSendMessage}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg p-2 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Sidebar - User Info */}
      <div className="w-64 bg-gray-800 border-l border-gray-700 p-5">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">MEDIA & FILES</h3>
        <div className="space-y-2 mb-6">
          <div className="flex items-center text-sm text-gray-300">
            <Image className="w-4 h-4 mr-2 text-gray-400" />
            <span>dashboard_preview.png</span>
          </div>
          <div className="flex items-center text-sm text-gray-300">
            <Paperclip className="w-4 h-4 mr-2 text-gray-400" />
            <span>source_files.zip</span>
          </div>
        </div>

        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">PERSONAL INFO</h3>
        <div className="space-y-3">
          <div>
            <p className="text-xs text-gray-400">Email</p>
            <p className="text-sm text-gray-200 break-words">rahul.s@apnacht.com</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Location</p>
            <p className="text-sm text-gray-200">Mumbai, India</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApnaChat;