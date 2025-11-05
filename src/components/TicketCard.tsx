import { Link } from 'react-router-dom';
import { Ticket, Channel } from '@/types';
import { Phone, MessageCircle, Mail, FileText, Globe, Clock, AlertCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import clsx from 'clsx';

interface TicketCardProps {
  ticket: Ticket;
  onClick?: () => void;
}

const channelIcons: Record<Channel, any> = {
  PHONE: Phone,
  WHATSAPP: MessageCircle,
  WEBCHAT: Globe,
  EMAIL: Mail,
  FORM: FileText,
};

const statusColors = {
  OPEN: 'bg-blue-100 text-blue-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  NEED_INFO: 'bg-orange-100 text-orange-800',
  RESOLVED: 'bg-green-100 text-green-800',
  CLOSED: 'bg-gray-100 text-gray-800',
};

const priorityColors = {
  LOW: 'text-gray-600',
  MEDIUM: 'text-blue-600',
  HIGH: 'text-orange-600',
  URGENT: 'text-red-600',
};

const sentimentIcons = {
  POSITIVE: '😊',
  NEUTRAL: '😐',
  NEGATIVE: '😞',
};

const TicketCard = ({ ticket, onClick }: TicketCardProps) => {
  const ChannelIcon = channelIcons[ticket.channel];

  return (
    <Link
      to={`/ticket/${ticket.id}`}
      onClick={onClick}
      className="block bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          <ChannelIcon className="w-4 h-4 text-gray-500" />
          <span className="font-semibold text-gray-900">#{ticket.number}</span>
          <span className={clsx('px-2 py-0.5 text-xs font-medium rounded-full', statusColors[ticket.status])}>
            {ticket.status}
          </span>
          {ticket.slaBreach && (
            <AlertCircle className="w-4 h-4 text-red-500" />
          )}
        </div>
        <span className={clsx('text-xs font-medium', priorityColors[ticket.priority])}>
          {ticket.priority}
        </span>
      </div>

      <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-1">
        {ticket.subject}
      </h3>
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {ticket.description}
      </p>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-3">
          <span className="font-medium">{ticket.contactName}</span>
          {ticket.assigneeName && (
            <span>→ {ticket.assigneeName}</span>
          )}
          {ticket.sentiment && (
            <span>{sentimentIcons[ticket.sentiment]}</span>
          )}
        </div>
        <div className="flex items-center">
          <Clock className="w-3 h-3 mr-1" />
          {formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true })}
        </div>
      </div>

      {ticket.tags && ticket.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {ticket.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded"
            >
              {tag}
            </span>
          ))}
          {ticket.tags.length > 3 && (
            <span className="px-2 py-0.5 text-xs text-gray-500">
              +{ticket.tags.length - 3} more
            </span>
          )}
        </div>
      )}
    </Link>
  );
};

export default TicketCard;
