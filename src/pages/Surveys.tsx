import { useEffect, useState } from 'react';
import { MessageSquare, Plus, BarChart } from 'lucide-react';
import { surveysApi } from '@/lib/api';
import { Survey } from '@/types';

const Surveys = () => {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSurveys();
  }, []);

  const loadSurveys = async () => {
    try {
      const data = await surveysApi.getSurveys();
      setSurveys(data as any);
    } catch (error) {
      console.error('Error loading surveys:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Surveys</h1>
          <button className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            New Survey
          </button>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Manage IKM, NPS, and CSAT surveys
        </p>
      </div>

      <div className="flex-1 overflow-auto p-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading surveys...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {surveys.map((survey) => (
              <div key={survey.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{survey.name}</h3>
                    <span className="inline-block px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-800 rounded mt-1">
                      {survey.type}
                    </span>
                  </div>
                  <MessageSquare className="w-5 h-5 text-gray-400" />
                </div>

                <p className="text-sm text-gray-600 mb-3">
                  {survey.questions.length} questions
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <span className={`text-xs font-medium ${survey.active ? 'text-green-600' : 'text-gray-500'}`}>
                    {survey.active ? 'Active' : 'Inactive'}
                  </span>
                  <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center">
                    <BarChart className="w-4 h-4 mr-1" />
                    View Results
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Surveys;
