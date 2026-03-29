import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/auth';
import { fetchMeals, type Meal } from '../lib/api';
import { User, Mail, Calendar, Utensils } from 'lucide-react';

export const Profile = () => {
  const { user } = useAuthStore();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMeals().then((data) => {
      setMeals(data);
      setLoading(false);
    }).catch(console.error);
  }, []);

  const stats = {
    total: meals.length,
    breakfast: meals.filter(m => m.category === 'breakfast').length,
    lunch: meals.filter(m => m.category === 'lunch').length,
    dinner: meals.filter(m => m.category === 'dinner').length,
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-orange-400 to-orange-500"></div>
        <div className="px-8 pb-8 relative">
          <div className="absolute -top-12 left-8">
            <div className="w-24 h-24 bg-white rounded-full p-2 shadow-lg">
              <div className="w-full h-full bg-orange-100 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-orange-500" />
              </div>
            </div>
          </div>
          
          <div className="mt-16 space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {user.user_metadata?.name || '神秘食客'}
              </h1>
              <div className="mt-2 flex items-center text-gray-500 space-x-4">
                <span className="flex items-center">
                  <Mail className="w-4 h-4 mr-1.5" />
                  {user.email}
                </span>
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1.5" />
                  加入于 {new Date(user.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Utensils className="w-5 h-5 mr-2 text-orange-500" />
                我的餐食统计
              </h2>
              
              {loading ? (
                <div className="animate-pulse flex space-x-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex-1 h-24 bg-gray-100 rounded-2xl"></div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
                    <p className="text-sm text-orange-600 font-medium mb-1">总餐食数</p>
                    <p className="text-3xl font-bold text-orange-700">{stats.total}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-sm text-gray-600 font-medium mb-1">早餐</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.breakfast}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-sm text-gray-600 font-medium mb-1">午餐</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.lunch}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-sm text-gray-600 font-medium mb-1">晚餐</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.dinner}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
