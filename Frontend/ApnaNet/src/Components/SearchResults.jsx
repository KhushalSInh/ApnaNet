import React from 'react';
import { UserPlusIcon } from '@heroicons/react/24/outline';

const SearchResults = ({ users, onSelectUser, onClose }) => {
     console.log('SearchResults received users:', users); // Debug log

     if (!users || users.length === 0) return null;

     return (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-50 max-h-96 overflow-y-auto">
               <div className="p-2">
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-3 py-2">
                         Search Results ({users.length})
                    </h3>
                    {users.map((user) => (
                         <div
                              key={user._id || user.id}
                              onClick={() => {
                                   console.log('Selected user:', user);
                                   onSelectUser(user);
                                   onClose();
                              }}
                              className="flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors rounded-lg group"
                         >
                              <div className="relative">
                                   <img
                                        src={user.avatar && user.avatar !== 'default-avatar.png'
                                             ? user.avatar
                                             : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=5048e5&color=fff&bold=true`}
                                        alt={user.name}
                                        className="w-10 h-10 rounded-full object-cover"
                                        onError={(e) => {
                                             e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=5048e5&color=fff`;
                                        }}
                                   />
                                   {user.status === 'online' && (
                                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-white dark:border-slate-800"></span>
                                   )}
                              </div>
                              <div className="flex-1">
                                   <p className="font-semibold text-slate-900 dark:text-white">{user.name}</p>
                                   <p className="text-xs text-slate-500">{user.email}</p>
                              </div>
                              <button className="p-2 rounded-full bg-[#5048e5]/10 text-[#5048e5] opacity-0 group-hover:opacity-100 transition-all hover:bg-[#5048e5] hover:text-white">
                                   <UserPlusIcon className="w-4 h-4" />
                              </button>
                         </div>
                    ))}
               </div>
          </div>
     );
};

export default SearchResults;