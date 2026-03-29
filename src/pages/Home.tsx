import React from 'react';
import { Link } from 'react-router-dom';
import { Dices, Sparkles, UtensilsCrossed } from 'lucide-react';
import { useAuthStore } from '../store/auth';

export const Home = () => {
  const { user } = useAuthStore();

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
      <div className="space-y-6 max-w-2xl">
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">
          今天吃什么？<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-green-500">
            不再是个难题
          </span>
        </h1>
        <p className="text-xl text-gray-600">
          管理你的专属餐食库，通过随机抽取或 AI 智能推荐，轻松决定每一餐！
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl px-4">
        <Link
          to={user ? "/random" : "/login"}
          className="group relative bg-white p-8 rounded-2xl shadow-sm border border-orange-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-orange-500" />
          <div className="flex flex-col items-center space-y-4">
            <div className="p-4 bg-orange-50 rounded-full group-hover:scale-110 transition-transform duration-300">
              <Dices className="w-12 h-12 text-orange-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">随机选餐</h2>
            <p className="text-gray-500">
              从你的餐食库中随机抽取，交给命运来决定！
            </p>
          </div>
        </Link>

        <Link
          to={user ? "/ai-recommend" : "/login"}
          className="group relative bg-white p-8 rounded-2xl shadow-sm border border-green-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-green-500" />
          <div className="flex flex-col items-center space-y-4">
            <div className="p-4 bg-green-50 rounded-full group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">AI 智能推荐</h2>
            <p className="text-gray-500">
              根据你的喜好和历史数据，让 AI 为你量身定制！
            </p>
          </div>
        </Link>
      </div>

      {!user && (
        <div className="pt-8 flex flex-col items-center space-y-4">
          <UtensilsCrossed className="w-8 h-8 text-gray-400" />
          <p className="text-gray-500">开始建立你的私人餐食库</p>
          <Link
            to="/register"
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-colors"
          >
            立即注册
          </Link>
        </div>
      )}
    </div>
  );
};
