import { useState, useEffect, useRef } from 'react';
import { Message } from '@/types';
import { format } from 'date-fns';
import { Paperclip, Send, StickyNote } from 'lucide-react';
import clsx from 'clsx';

interface ConversationPaneProps {
  messages: Message[];
  onSendReply: (content: string, attachments?: string[]) => void;
  onSendNote: (content: string) => void;
  isLoading?: boolean;
}

const ConversationPane = ({ messages, onSendReply, onSendNote, isLoading }: ConversationPaneProps) => {
  const [replyContent, setReplyContent] = useState('');
  const [isNoteMode, setIsNoteMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!replyContent.trim()) return;

    if (isNoteMode) {
      onSendNote(replyContent);
    } else {
      onSendReply(replyContent);
    }

    setReplyContent('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No messages yet
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={clsx(
                'flex',
                message.senderType === 'AGENT' ? 'justify-end' : 'justify-start'
              )}
            >
              <div
                className={clsx(
                  'max-w-[70%] rounded-lg p-3',
                  message.isInternal
                    ? 'bg-yellow-50 border border-yellow-200'
                    : message.senderType === 'AGENT'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={clsx(
                    'text-xs font-medium',
                    message.isInternal
                      ? 'text-yellow-900'
                      : message.senderType === 'AGENT'
                      ? 'text-blue-100'
                      : 'text-gray-600'
                  )}>
                    {message.senderName}
                    {message.isInternal && ' (Internal Note)'}
                  </span>
                  <span className={clsx(
                    'text-xs ml-2',
                    message.isInternal
                      ? 'text-yellow-700'
                      : message.senderType === 'AGENT'
                      ? 'text-blue-200'
                      : 'text-gray-500'
                  )}>
                    {format(new Date(message.timestamp), 'HH:mm')}
                  </span>
                </div>
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                {message.attachments && message.attachments.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {message.attachments.map((attachment) => (
                      <a
                        key={attachment.id}
                        href={attachment.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={clsx(
                          'flex items-center text-xs underline',
                          message.senderType === 'AGENT' ? 'text-blue-100' : 'text-blue-600'
                        )}
                      >
                        <Paperclip className="w-3 h-3 mr-1" />
                        {attachment.filename}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-gray-200 p-4 bg-white">
        <div className="flex items-center mb-2">
          <button
            onClick={() => setIsNoteMode(!isNoteMode)}
            className={clsx(
              'flex items-center px-3 py-1 text-xs font-medium rounded-full transition-colors',
              isNoteMode
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            )}
          >
            <StickyNote className="w-3 h-3 mr-1" />
            {isNoteMode ? 'Internal Note Mode' : 'Reply Mode'}
          </button>
        </div>
        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={isNoteMode ? "Add internal note..." : "Type your reply..."}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              disabled={isLoading}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <button
              onClick={handleSend}
              disabled={!replyContent.trim() || isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationPane;
