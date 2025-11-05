import { useEffect, useState } from 'react';
import { Route as RouteIcon, Plus, Clock, AlertCircle } from 'lucide-react';
import { routingApi } from '@/lib/api';
import { RoutingRule, SLAPolicy } from '@/types';

const Routing = () => {
  const [rules, setRules] = useState<RoutingRule[]>([]);
  const [slaPolicies, setSLAPolicies] = useState<SLAPolicy[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'rules' | 'sla'>('rules');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [rulesData, slaData] = await Promise.all([
        routingApi.getRules(),
        routingApi.getSLAPolicies(),
      ]);
      setRules(rulesData as any);
      setSLAPolicies(slaData as any);
    } catch (error) {
      console.error('Error loading routing data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Routing & SLA</h1>
          <button className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            {activeTab === 'rules' ? 'New Rule' : 'New SLA Policy'}
          </button>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTab('rules')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === 'rules'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <RouteIcon className="w-4 h-4 inline mr-2" />
            Routing Rules
          </button>
          <button
            onClick={() => setActiveTab('sla')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === 'sla'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Clock className="w-4 h-4 inline mr-2" />
            SLA Policies
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading...</p>
            </div>
          </div>
        ) : activeTab === 'rules' ? (
          <div className="space-y-4">
            {rules.map((rule) => (
              <div key={rule.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{rule.name}</h3>
                    <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded mt-1 ${
                      rule.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {rule.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">Priority: {rule.priority}</span>
                </div>

                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Conditions:</span>
                    <ul className="list-disc list-inside ml-2 text-gray-600">
                      {rule.conditions.map((condition, index) => (
                        <li key={index}>
                          {condition.field} {condition.operator} {condition.value}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Assign to:</span>
                    <span className="ml-2 text-gray-600">
                      {rule.assignTo.type} - {rule.assignTo.value}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {slaPolicies.map((policy) => (
              <div key={policy.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{policy.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded ${
                        policy.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {policy.active ? 'Active' : 'Inactive'}
                      </span>
                      <span className="text-xs text-gray-500">
                        Priority: {policy.priority}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <span className="text-sm font-medium text-gray-700">Response Time:</span>
                    <p className="text-lg font-semibold text-blue-600">
                      {policy.responseTimeMinutes} minutes
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700">Resolve Time:</span>
                    <p className="text-lg font-semibold text-blue-600">
                      {policy.resolveTimeMinutes} minutes
                    </p>
                  </div>
                </div>

                {policy.escalationRules.length > 0 && (
                  <div>
                    <span className="text-sm font-medium text-gray-700 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      Escalation Rules:
                    </span>
                    <ul className="list-disc list-inside ml-6 mt-1 text-sm text-gray-600">
                      {policy.escalationRules.map((rule, index) => (
                        <li key={index}>
                          Level {rule.level}: After {rule.triggerAfterMinutes}m → {rule.escalateTo}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Routing;
