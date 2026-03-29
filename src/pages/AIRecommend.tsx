import React, { useState, useEffect } from 'react';
import { Sparkles, UtensilsCrossed, AlertCircle } from 'lucide-react';
import { fetchMeals, type Meal } from '../lib/api';

interface AIRecommendation {
  meal: string;
  reason: string;
  nutrition_info: string;
}

export const AIRecommend = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mealType, setMealType] = useState<'早餐' | '午餐' | '晚餐'>('午餐');
  const [preferences, setPreferences] = useState('');

  useEffect(() => {
    fetchMeals().then(setMeals).catch(console.error);
  }, []);

  const getRecommendation = async () => {
    setLoading(true);
    setError('');
    setRecommendation(null);

    try {
      // 本地开发时直接调用，部署后可能需要处理跨域
      const response = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          meal_type: mealType,
          preferences,
          user_meals: meals.map(m => ({ name: m.name, category: m.category })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '请求失败');
      }

      setRecommendation(data.recommendation);
    } catch (err: any) {
      console.error('AI 推荐失败:', err);
      setError(err.message || '获取推荐失败，请检查网络或稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 min-h-[80vh] flex flex-col justify-center py-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-4 bg-green-50 rounded-full mb-4">
          <Sparkles className="w-12 h-12 text-green-500" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900">AI 智能推荐</h1>
        <p className="text-gray-500 text-lg">让懂你的 AI 为你量身定制完美的一餐</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-green-100 p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">这顿吃什么？</label>
            <div className="flex space-x-2 bg-gray-50 p-1 rounded-lg">
              {['早餐', '午餐', '晚餐'].map((type) => (
                <button
                  key={type}
                  onClick={() => setMealType(type as any)}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                    mealType === type
                      ? 'bg-white text-green-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">有什么特别想吃或不想吃的？</label>
            <input
              type="text"
              value={preferences}
              onChange={(e) => setPreferences(e.target.value)}
              placeholder="例如：想吃清淡点、不要辣、想吃面..."
              className="w-full px-4 py-2 bg-gray-50 border-transparent focus:bg-white border focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-lg transition-colors"
            />
          </div>
        </div>

        <div className="flex justify-center pt-4 border-t border-gray-100">
          <button
            onClick={getRecommendation}
            disabled={loading}
            className="group relative inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white bg-green-500 rounded-full hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-lg hover:shadow-green-500/30"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                AI 思考中...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                {recommendation ? '重新推荐' : '开始智能推荐'}
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {recommendation && !loading && (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-1 border border-green-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white/80 backdrop-blur-sm rounded-[22px] p-6 md:p-8 space-y-6">
            <div className="text-center space-y-2">
              <p className="text-green-600 font-medium tracking-wide text-sm">AI 为你推荐</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {recommendation.meal}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-green-100/50">
              <div className="space-y-3 bg-white p-5 rounded-2xl shadow-sm border border-gray-50">
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  推荐理由
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {recommendation.reason}
                </p>
              </div>
              
              <div className="space-y-3 bg-white p-5 rounded-2xl shadow-sm border border-gray-50">
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  营养分析
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {recommendation.nutrition_info}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
