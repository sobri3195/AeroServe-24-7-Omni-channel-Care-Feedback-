import { useEffect, useState } from 'react';
import { useTicketStore } from '@/store/ticketStore';
import TicketCard from '@/components/TicketCard';
import { Filter, RefreshCw, Plus, Phone, MessageCircle, Mail, Globe, FileText } from 'lucide-react';
import clsx from 'clsx';

const Inbox = () => {
  const { tickets, isLoading, fetchTickets, setFilters } = useTicketStore();
  const [selectedChannel, setSelectedChannel] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [selectedPriority, setSelectedPriority] = useState<string>('');

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const handleChannelFilter = (channel: string) => {
    const newChannel = selectedChannel === channel ? '' : channel;
    setSelectedChannel(newChannel);
    setFilters({ channel: newChannel || undefined });
  };

  const handleStatusFilter = (status: string) => {
    const newStatus = selectedStatus === status ? '' : status;
    setSelectedStatus(newStatus);
    setFilters({ status: newStatus || undefined });
  };

  const handlePriorityFilter = (priority: string) => {
    const newPriority = selectedPriority === priority ? '' : priority;
    setSelectedPriority(newPriority);
    setFilters({ priority: newPriority || undefined });
  };

  const channels = [
    { id: 'PHONE', name: 'Phone', icon: Phone, color: 'blue' },
    { id: 'WHATSAPP', name: 'WhatsApp', icon: MessageCircle, color: 'green' },
    { id: 'WEBCHAT', name: 'Web Chat', icon: Globe, color: 'purple' },
    { id: 'EMAIL', name: 'Email', icon: Mail, color: 'red' },
    { id: 'FORM', name: 'Form', icon: FileText, color: 'yellow' },
  ];

  const statuses = [
    { id: 'OPEN', name: 'Open' },
    { id: 'PENDING', name: 'Pending' },
    { id: 'NEED_INFO', name: 'Need Info' },
    { id: 'RESOLVED', name: 'Resolved' },
  ];

  const priorities = [
    { id: 'LOW', name: 'Low' },
    { id: 'MEDIUM', name: 'Medium' },
    { id: 'HIGH', name: 'High' },
    { id: 'URGENT', name: 'Urgent' },
  ];

  const channelCounts = channels.reduce((acc, channel) => {
    acc[channel.id] = tickets.filter(t => t.channel === channel.id).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Omni Inbox</h1>
            <p className="text-sm text-gray-600 mt-1">
              {tickets.length} ticket{tickets.length !== 1 ? 's' : ''}
              {selectedChannel && ` • ${channels.find(c => c.id === selectedChannel)?.name}`}
              {selectedStatus && ` • ${statuses.find(s => s.id === selectedStatus)?.name}`}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => fetchTickets()}
              disabled={isLoading}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw className={clsx('w-4 h-4 mr-2', isLoading && 'animate-spin')} />
              Refresh
            </button>
            <button className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              New Ticket
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-4 overflow-x-auto pb-2">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Channels:</span>
          </div>
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <button
                key={channel.id}
                onClick={() => handleChannelFilter(channel.id)}
                className={clsx(
                  'flex items-center px-3 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap',
                  selectedChannel === channel.id
                    ? 'bg-blue-100 text-blue-800 border-2 border-blue-300'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                <Icon className="w-3.5 h-3.5 mr-1.5" />
                {channel.name}
                <span className="ml-1.5 px-1.5 py-0.5 bg-white rounded-full text-xs">
                  {channelCounts[channel.id] || 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center space-x-4 mt-3 overflow-x-auto">
          <span className="text-sm font-medium text-gray-700">Status:</span>
          {statuses.map((status) => (
            <button
              key={status.id}
              onClick={() => handleStatusFilter(status.id)}
              className={clsx(
                'px-3 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap',
                selectedStatus === status.id
                  ? 'bg-blue-100 text-blue-800 border-2 border-blue-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              )}
            >
              {status.name}
            </button>
          ))}

          <span className="text-sm font-medium text-gray-700 ml-4">Priority:</span>
          {priorities.map((priority) => (
            <button
              key={priority.id}
              onClick={() => handlePriorityFilter(priority.id)}
              className={clsx(
                'px-3 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap',
                selectedPriority === priority.id
                  ? 'bg-blue-100 text-blue-800 border-2 border-blue-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              )}
            >
              {priority.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading tickets...</p>
            </div>
          </div>
        ) : tickets.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tickets found</h3>
            <p className="text-gray-600">Try adjusting your filters or create a new ticket</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {tickets.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Inbox;
