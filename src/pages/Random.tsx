import React, { useState, useEffect } from 'react';
import { Dices, RefreshCw } from 'lucide-react';
import { fetchMeals, type Meal } from '../lib/api';
import { Link } from 'react-router-dom';

export const Random = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>('');

  useEffect(() => {
    const loadMeals = async () => {
      try {
        const data = await fetchMeals();
        setMeals(data);
      } catch (error) {
        console.error('Failed to load meals:', error);
      } finally {
        setLoading(false);
      }
    };
    loadMeals();
  }, []);

  const handleSpin = () => {
    const availableMeals = category ? meals.filter(m => m.category === category) : meals;
    
    if (availableMeals.length === 0) return;

    setIsSpinning(true);
    setSelectedMeal(null);

    // 模拟抽取动画
    let count = 0;
    const maxCount = 20;
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * availableMeals.length);
      setSelectedMeal(availableMeals[randomIndex]);
      count++;

      if (count >= maxCount) {
        clearInterval(interval);
        setIsSpinning(false);
      }
    }, 100);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (meals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <div className="p-6 bg-orange-50 rounded-full">
          <Dices className="w-16 h-16 text-orange-500" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-900">餐食库空空如也</h2>
          <p className="text-gray-500">需要先添加一些餐食才能进行随机抽取哦</p>
        </div>
        <Link
          to="/meals"
          className="px-6 py-3 bg-orange-500 text-white font-medium rounded-full hover:bg-orange-600 transition-colors"
        >
          去添加餐食
        </Link>
      </div>
    );
  }

  const availableCount = category ? meals.filter(m => m.category === category).length : meals.length;

  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[80vh] space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold text-gray-900">随机选餐</h1>
        <p className="text-gray-500">交给命运的齿轮来决定今天吃什么吧！</p>
      </div>

      <div className="flex space-x-2 bg-white p-1 rounded-lg shadow-sm border border-gray-100">
        <button
          onClick={() => setCategory('')}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
            category === '' ? 'bg-orange-50 text-orange-600' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          全部 ({meals.length})
        </button>
        <button
          onClick={() => setCategory('breakfast')}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
            category === 'breakfast' ? 'bg-orange-50 text-orange-600' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          早餐 ({meals.filter(m => m.category === 'breakfast').length})
        </button>
        <button
          onClick={() => setCategory('lunch')}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
            category === 'lunch' ? 'bg-orange-50 text-orange-600' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          午餐 ({meals.filter(m => m.category === 'lunch').length})
        </button>
        <button
          onClick={() => setCategory('dinner')}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
            category === 'dinner' ? 'bg-orange-50 text-orange-600' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          晚餐 ({meals.filter(m => m.category === 'dinner').length})
        </button>
      </div>

      <div className="w-full bg-white rounded-3xl shadow-sm border border-orange-100 p-8 min-h-[300px] flex flex-col items-center justify-center relative overflow-hidden">
        {selectedMeal ? (
          <div className={`text-center transition-all duration-300 ${isSpinning ? 'scale-110 opacity-50 blur-sm' : 'scale-100 opacity-100 blur-0'}`}>
            <h2 className="text-4xl font-bold text-orange-500 mb-4">{selectedMeal.name}</h2>
            {selectedMeal.description && (
              <p className="text-gray-600 max-w-md mx-auto">{selectedMeal.description}</p>
            )}
          </div>
        ) : (
          <div className="text-center text-gray-400 space-y-4">
            <Dices className="w-16 h-16 mx-auto opacity-50" />
            <p className="text-lg">点击下方按钮开始抽取</p>
          </div>
        )}
      </div>

      <button
        onClick={handleSpin}
        disabled={isSpinning || availableCount === 0}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-orange-500 rounded-full hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/30"
      >
        <RefreshCw className={`w-6 h-6 mr-2 ${isSpinning ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
        {isSpinning ? '抽取中...' : selectedMeal ? '再抽一次' : '开始抽取'}
      </button>

      {availableCount === 0 && (
        <p className="text-red-500 text-sm">当前分类下没有餐食，请切换分类或添加餐食</p>
      )}
    </div>
  );
};
