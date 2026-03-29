import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Image as ImageIcon, UtensilsCrossed } from 'lucide-react';
import { fetchMeals, addMeal, deleteMeal, type Meal } from '../lib/api';

const CATEGORIES = [
  { value: 'breakfast', label: '早餐' },
  { value: 'lunch', label: '午餐' },
  { value: 'dinner', label: '晚餐' },
];

export const Meals = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('');
  const [isAdding, setIsAdding] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'breakfast' | 'lunch' | 'dinner'>('lunch');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const loadMeals = async () => {
    try {
      setLoading(true);
      const data = await fetchMeals(filter || undefined);
      setMeals(data);
    } catch (error) {
      console.error('Failed to load meals:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMeals();
  }, [filter]);

  const handleAddMeal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      await addMeal({ name, category, description, image_url: imageUrl });
      setIsAdding(false);
      setName('');
      setDescription('');
      setImageUrl('');
      loadMeals();
    } catch (error) {
      console.error('Failed to add meal:', error);
      alert('添加失败，请重试');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('确定要删除这个餐食吗？')) return;
    try {
      await deleteMeal(id);
      loadMeals();
    } catch (error) {
      console.error('Failed to delete meal:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-900">我的餐食库</h1>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="inline-flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          添加新餐食
        </button>
      </div>

      {/* 筛选器 */}
      <div className="flex space-x-2">
        <button
          onClick={() => setFilter('')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            filter === ''
              ? 'bg-gray-900 text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          全部
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            onClick={() => setFilter(c.value)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === c.value
                ? 'bg-orange-500 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* 添加表单 */}
      {isAdding && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100 mb-8">
          <h2 className="text-xl font-bold mb-4">添加新餐食</h2>
          <form onSubmit={handleAddMeal} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">名称</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500"
                  placeholder="例如：西红柿炒鸡蛋"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">分类</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500"
                >
                  {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">描述 (可选)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500"
                rows={2}
                placeholder="简单描述一下这道菜..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">图片 URL (可选)</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500"
                placeholder="https://..."
              />
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition-colors"
              >
                保存餐食
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 餐食列表 */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
      ) : meals.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
          <UtensilsCrossed className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900">还没有餐食</h3>
          <p className="mt-1 text-gray-500">点击上方按钮添加你的第一道餐食吧</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {meals.map((meal) => (
            <div key={meal.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
              <div className="h-48 bg-gray-100 relative">
                {meal.image_url ? (
                  <img src={meal.image_url} alt={meal.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <ImageIcon className="w-12 h-12 opacity-20" />
                  </div>
                )}
                <div className="absolute top-2 right-2">
                  <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-orange-600">
                    {CATEGORIES.find(c => c.value === meal.category)?.label}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900 truncate">{meal.name}</h3>
                  <button
                    onClick={() => handleDelete(meal.id)}
                    className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                {meal.description && (
                  <p className="text-sm text-gray-500 line-clamp-2">{meal.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
