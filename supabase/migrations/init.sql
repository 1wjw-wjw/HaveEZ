-- 创建餐食表
CREATE TABLE public.meals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(20) NOT NULL CHECK (category IN ('breakfast', 'lunch', 'dinner')),
    description TEXT,
    image_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_meals_user_id ON public.meals(user_id);
CREATE INDEX idx_meals_category ON public.meals(category);
CREATE INDEX idx_meals_created_at ON public.meals(created_at DESC);

-- 创建推荐历史表
CREATE TABLE public.recommendation_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    meal_name VARCHAR(255) NOT NULL,
    recommendation_type VARCHAR(20) NOT NULL CHECK (recommendation_type IN ('random', 'ai')),
    reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_rec_history_user_id ON public.recommendation_history(user_id);
CREATE INDEX idx_rec_history_created_at ON public.recommendation_history(created_at DESC);

-- 授予权限
GRANT SELECT ON public.meals TO anon;
GRANT SELECT ON public.recommendation_history TO anon;

GRANT ALL PRIVILEGES ON public.meals TO authenticated;
GRANT ALL PRIVILEGES ON public.recommendation_history TO authenticated;

-- 创建行级安全策略
ALTER TABLE public.meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recommendation_history ENABLE ROW LEVEL SECURITY;

-- 餐食数据只能由所有者访问和管理
CREATE POLICY "Users can view own meals" ON public.meals
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own meals" ON public.meals
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own meals" ON public.meals
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own meals" ON public.meals
    FOR DELETE USING (auth.uid() = user_id);

-- 推荐历史只能由所有者访问和管理
CREATE POLICY "Users can view own recommendation history" ON public.recommendation_history
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own recommendation history" ON public.recommendation_history
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own recommendation history" ON public.recommendation_history
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own recommendation history" ON public.recommendation_history
    FOR DELETE USING (auth.uid() = user_id);
