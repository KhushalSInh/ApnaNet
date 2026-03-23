import React, { useState } from 'react';
import { CheckCircleIcon as CheckCircleSolid } from '@heroicons/react/24/solid';
import { TrashIcon, DocumentIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';

const Message = ({ message, isMe, onDelete }) => {
     const [showActions, setShowActions] = useState(false);

     const formatTime = (timestamp) => {
          return new Date(timestamp).toLocaleTimeString([], {
               hour: '2-digit',
               minute: '2-digit'
          });
     };

     const handleDelete = () => {
          if (window.confirm('Delete this message?')) {
               onDelete(message._id || message.id);
          }
     };

     // Get sender name
     const getSenderName = () => {
          if (isMe) return 'You';
          return message.senderId?.name || message.senderName || 'User';
     };

     // Get sender avatar
     const getSenderAvatar = () => {
          if (isMe) return null;
          const avatarUrl = message.senderId?.avatar || message.senderAvatar;
          const name = message.senderId?.name || message.senderName || 'User';

          return avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=5048e5&color=fff`;
     };

     return (
          <div
               className={`flex ${isMe ? 'justify-end' : 'justify-start'} group`}
               onMouseEnter={() => setShowActions(true)}
               onMouseLeave={() => setShowActions(false)}
          >
               <div className={`max-w-[70%] sm:max-w-md ${isMe ? 'order-2' : ''}`}>
                    {!isMe && (
                         <div className="flex items-center gap-2 mb-1 ml-1">
                              <img
                                   src={getSenderAvatar()}
                                   alt={getSenderName()}
                                   className="w-6 h-6 rounded-full"
                                   onError={(e) => {
                                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(getSenderName())}&background=5048e5&color=fff`;
                                   }}
                              />
                              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                                   {getSenderName()}
                              </span>
                         </div>
                    )}

                    <div className="relative">
                         <div
                              className={`
              rounded-2xl px-4 py-2 break-words
              ${isMe
                                        ? 'bg-[#5048e5] text-white rounded-br-none'
                                        : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-bl-none shadow-sm'
                                   }
            `}
                         >
                              {message.content && <p className="text-sm">{message.content}</p>}
                              
                              {message.attachments && message.attachments.length > 0 && (
                                   <div className={`mt-2 ${message.content ? 'pt-2 border-t border-white/20 dark:border-slate-700' : ''}`}>
                                        {message.attachments.map((file, index) => {
                                             const url = file.url.startsWith('http') ? file.url : `http://localhost:8080/${file.url}`;
                                             return (
                                                  <div key={index} className="mb-2 last:mb-0">
                                                       {file.fileType?.startsWith('image/') ? (
                                                            <a href={url} target="_blank" rel="noopener noreferrer">
                                                                 <img 
                                                                      src={url} 
                                                                      alt={file.fileName} 
                                                                      className="max-w-full h-auto max-h-64 rounded-lg cursor-pointer hover:opacity-90 transition-opacity object-cover"
                                                                 />
                                                            </a>
                                                       ) : (
                                                            <a 
                                                                 href={url}
                                                                 target="_blank" rel="noopener noreferrer"
                                                                 className={`flex items-center gap-3 p-3 rounded-lg ${isMe ? 'bg-white/10 hover:bg-white/20' : 'bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700'} transition-colors`}
                                                            >
                                                                 <div className={`p-2 rounded-lg ${isMe ? 'bg-white/20' : 'bg-[#5048e5]/10 text-[#5048e5]'}`}>
                                                                      <DocumentIcon className="w-6 h-6" />
                                                                 </div>
                                                                 <div className="flex-1 min-w-0">
                                                                      <p className="text-sm font-medium truncate">{file.fileName}</p>
                                                                      <p className="text-xs opacity-70">{(file.fileSize / 1024 / 1024).toFixed(2)} MB</p>
                                                                 </div>
                                                                 <ArrowDownTrayIcon className="w-5 h-5 opacity-70" />
                                                            </a>
                                                       )}
                                                  </div>
                                             );
                                        })}
                                   </div>
                              )}
                         </div>

                         {/* Message Actions */}
                         {isMe && showActions && (
                              <div className="absolute -top-8 right-0 flex items-center gap-1 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 p-1">
                                   <button
                                        onClick={handleDelete}
                                        className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-red-500"
                                   >
                                        <TrashIcon className="w-4 h-4" />
                                   </button>
                              </div>
                         )}
                    </div>

                    <div className={`flex items-center gap-1 mt-1 text-xs text-slate-400 ${isMe ? 'justify-end' : 'justify-start'} px-1`}>
                         <span>{formatTime(message.createdAt || message.timestamp)}</span>
                         {isMe && (
                              <>
                                   {message.readBy?.length > 0 ? (
                                        <CheckCircleSolid className="w-3 h-3 text-blue-500" />
                                   ) : (
                                        <CheckCircleSolid className="w-3 h-3 text-slate-400" />
                                   )}
                              </>
                         )}
                    </div>
               </div>
          </div>
     );
};

export default Message;