import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTicketStore } from '@/store/ticketStore';
import ConversationPane from '@/components/ConversationPane';
import SLAChip from '@/components/SLAChip';
import {
  ArrowLeft,
  User,
  Calendar,
  Tag,
  AlertTriangle,
  DollarSign,
  FileWarning,
  ExternalLink,
} from 'lucide-react';
import { format } from 'date-fns';
import clsx from 'clsx';

const TicketDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { selectedTicket, messages, fetchTicket, fetchMessages, updateTicketStatus, addReply, addNote } = useTicketStore();
  const [isUpdating, setIsUpdating] = useState(false);
  const [showServiceRecovery, setShowServiceRecovery] = useState(false);
  const [showIncidentReport, setShowIncidentReport] = useState(false);

  useEffect(() => {
    if (id) {
      fetchTicket(id);
      fetchMessages(id);
    }
  }, [id, fetchTicket, fetchMessages]);

  const handleStatusChange = async (newStatus: string) => {
    if (!id) return;
    setIsUpdating(true);
    try {
      await updateTicketStatus(id, newStatus);
    } catch (error) {
      console.error('Failed to update status:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleSendReply = async (content: string, attachments?: string[]) => {
    if (!id) return;
    await addReply(id, content, attachments);
  };

  const handleSendNote = async (content: string) => {
    if (!id) return;
    await addNote(id, content);
  };

  if (!selectedTicket) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading ticket...</p>
        </div>
      </div>
    );
  }

  const statusOptions = ['OPEN', 'PENDING', 'NEED_INFO', 'RESOLVED', 'CLOSED'];

  return (
    <div className="h-full flex">
      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => navigate('/inbox')}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Inbox
            </button>
            <div className="flex items-center space-x-2">
              <select
                value={selectedTicket.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                disabled={isUpdating}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status.replace('_', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                #{selectedTicket.number} - {selectedTicket.subject}
              </h1>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  {selectedTicket.contactName}
                </span>
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {format(new Date(selectedTicket.createdAt), 'PPp')}
                </span>
                <span className="flex items-center">
                  <Tag className="w-4 h-4 mr-1" />
                  {selectedTicket.topic}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end space-y-2">
              {selectedTicket.slaResponseDue && (
                <SLAChip
                  dueDate={selectedTicket.slaResponseDue}
                  isBreach={selectedTicket.slaBreach}
                  type="response"
                />
              )}
              {selectedTicket.slaResolveDue && (
                <SLAChip
                  dueDate={selectedTicket.slaResolveDue}
                  isBreach={selectedTicket.slaBreach}
                  type="resolve"
                />
              )}
            </div>
          </div>

          {selectedTicket.tags && selectedTicket.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {selectedTicket.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 overflow-hidden">
          <ConversationPane
            messages={messages}
            onSendReply={handleSendReply}
            onSendNote={handleSendNote}
          />
        </div>
      </div>

      <aside className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
        <div className="p-4 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Ticket Information</h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-600">Status:</dt>
                <dd className="font-medium text-gray-900">{selectedTicket.status}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Priority:</dt>
                <dd className={clsx(
                  'font-medium',
                  selectedTicket.priority === 'URGENT' && 'text-red-600',
                  selectedTicket.priority === 'HIGH' && 'text-orange-600',
                  selectedTicket.priority === 'MEDIUM' && 'text-blue-600',
                  selectedTicket.priority === 'LOW' && 'text-gray-600'
                )}>
                  {selectedTicket.priority}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Channel:</dt>
                <dd className="font-medium text-gray-900">{selectedTicket.channel}</dd>
              </div>
              {selectedTicket.assigneeName && (
                <div className="flex justify-between">
                  <dt className="text-gray-600">Assigned to:</dt>
                  <dd className="font-medium text-gray-900">{selectedTicket.assigneeName}</dd>
                </div>
              )}
              {selectedTicket.mrn && (
                <div className="flex justify-between">
                  <dt className="text-gray-600">MRN:</dt>
                  <dd className="font-medium text-gray-900">{selectedTicket.mrn}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Description</h3>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">
              {selectedTicket.description}
            </p>
          </div>

          {selectedTicket.mrn && (
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Patient Information</h3>
              <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100">
                <span>View Patient Record</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => setShowServiceRecovery(!showServiceRecovery)}
                className="w-full flex items-center px-3 py-2 text-sm text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100"
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Service Recovery
              </button>
              <button
                onClick={() => setShowIncidentReport(!showIncidentReport)}
                className="w-full flex items-center px-3 py-2 text-sm text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100"
              >
                <FileWarning className="w-4 h-4 mr-2" />
                Report to Quality/CIRS
              </button>
              <button className="w-full flex items-center px-3 py-2 text-sm text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Escalate Ticket
              </button>
            </div>
          </div>

          {selectedTicket.relatedRecoveryId && (
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Related Recovery</h3>
              <div className="px-3 py-2 bg-green-50 rounded-lg text-sm text-green-800">
                Recovery #{selectedTicket.relatedRecoveryId}
              </div>
            </div>
          )}

          {selectedTicket.relatedIncidentId && (
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Related Incident</h3>
              <div className="px-3 py-2 bg-orange-50 rounded-lg text-sm text-orange-800">
                Incident #{selectedTicket.relatedIncidentId}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Sentiment</h3>
            <div className="flex items-center space-x-2">
              {selectedTicket.sentiment === 'POSITIVE' && (
                <span className="text-2xl">😊</span>
              )}
              {selectedTicket.sentiment === 'NEUTRAL' && (
                <span className="text-2xl">😐</span>
              )}
              {selectedTicket.sentiment === 'NEGATIVE' && (
                <span className="text-2xl">😞</span>
              )}
              <span className="text-sm text-gray-600">
                {selectedTicket.sentiment || 'Not analyzed'}
              </span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default TicketDetail;
