import { useEffect, useState, useCallback } from 'react';
import { Search, BookOpen, ThumbsUp, ThumbsDown, Plus, Edit } from 'lucide-react';
import { knowledgeBaseApi } from '@/lib/api';
import { KnowledgeArticle } from '@/types';

const KnowledgeBase = () => {
  const [articles, setArticles] = useState<KnowledgeArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeArticle | null>(null);

  const loadArticles = useCallback(async () => {
    try {
      const data = await knowledgeBaseApi.getArticles({ search: searchQuery });
      setArticles(data as any);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadArticles();
      return;
    }
    try {
      const data = await knowledgeBaseApi.searchArticles(searchQuery);
      setArticles(data as any);
    } catch (error) {
      console.error('Error searching articles:', error);
    }
  };

  const handleRate = async (articleId: string, helpful: boolean) => {
    try {
      await knowledgeBaseApi.rateArticle(articleId, helpful);
      loadArticles();
    } catch (error) {
      console.error('Error rating article:', error);
    }
  };

  return (
    <div className="h-full flex">
      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Knowledge Base</h1>
            <button className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              New Article
            </button>
          </div>
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search articles, FAQs, SOPs..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading articles...</p>
              </div>
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600">Try adjusting your search or create a new article</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {articles.map((article) => (
                <div
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{article.title}</h3>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded">{article.category}</span>
                        <span>v{article.version}</span>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{article.content}</p>

                  {article.tags && article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {article.tags.slice(0, 4).map((tag, index) => (
                        <span key={index} className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <div className="flex items-center space-x-3 text-xs text-gray-500">
                      <span>Updated {new Date(article.updatedAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRate(article.id, true);
                        }}
                        className="flex items-center text-xs text-green-600 hover:text-green-700"
                      >
                        <ThumbsUp className="w-3 h-3 mr-1" />
                        {article.helpfulCount}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRate(article.id, false);
                        }}
                        className="flex items-center text-xs text-red-600 hover:text-red-700"
                      >
                        <ThumbsDown className="w-3 h-3 mr-1" />
                        {article.notHelpfulCount}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedArticle && (
        <aside className="w-96 bg-white border-l border-gray-200 overflow-y-auto p-6">
          <button
            onClick={() => setSelectedArticle(null)}
            className="text-gray-600 hover:text-gray-900 mb-4"
          >
            ← Back
          </button>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedArticle.title}</h2>
          <div className="flex items-center space-x-2 mb-4">
            <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">{selectedArticle.category}</span>
            <span className="text-xs text-gray-500">Version {selectedArticle.version}</span>
          </div>
          <div className="prose prose-sm max-w-none">
            <div dangerouslySetInnerHTML={{ __html: selectedArticle.content }} />
          </div>
          {selectedArticle.tags && selectedArticle.tags.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {selectedArticle.tags.map((tag, index) => (
                  <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      )}
    </div>
  );
};

export default KnowledgeBase;
