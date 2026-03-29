## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[React前端应用]
    B --> C[Supabase认证服务]
    B --> D[Supabase数据库]
    B --> E[后端API服务]
    E --> F[LLM API服务]
    
    subgraph "前端层"
        B
    end
    
    subgraph "服务层"
        C
        D
        E
    end
    
    subgraph "外部服务"
        F
    end
```

## 2. 技术描述

- **前端**: React@18 + TailwindCSS@3 + Vite
- **初始化工具**: vite-init
- **后端**: Express@4 (用于AI推荐API代理)
- **数据库**: Supabase (PostgreSQL)
- **认证**: Supabase Auth
- **AI服务**: OpenAI API 或其他LLM服务

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 首页，展示推荐餐食和快速选餐入口 |
| /login | 登录页面，用户身份验证 |
| /register | 注册页面，新用户注册 |
| /meals | 餐食管理页面，添加编辑个人餐食 |
| /random | 随机选餐页面，概率性选择餐食 |
| /ai-recommend | AI推荐页面，智能推荐餐食 |
| /profile | 个人中心页面，用户信息管理 |

## 4. API定义

### 4.1 认证相关API

**用户注册**
```
POST /api/auth/register
```

请求参数：
| 参数名 | 参数类型 | 是否必需 | 描述 |
|-----------|-------------|-------------|-------------|
| email | string | true | 用户邮箱地址 |
| password | string | true | 用户密码（最少6位） |
| name | string | true | 用户昵称 |

响应示例：
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "用户名"
  },
  "session": "jwt_token"
}
```

**用户登录**
```
POST /api/auth/login
```

请求参数：
| 参数名 | 参数类型 | 是否必需 | 描述 |
|-----------|-------------|-------------|-------------|
| email | string | true | 用户邮箱地址 |
| password | string | true | 用户密码 |

### 4.2 餐食管理API

**获取用户餐食列表**
```
GET /api/meals
```

查询参数：
| 参数名 | 参数类型 | 是否必需 | 描述 |
|-----------|-------------|-------------|-------------|
| category | string | false | 餐食分类（breakfast/lunch/dinner） |

**添加新餐食**
```
POST /api/meals
```

请求参数：
| 参数名 | 参数类型 | 是否必需 | 描述 |
|-----------|-------------|-------------|-------------|
| name | string | true | 餐食名称 |
| category | string | true | 餐食分类 |
| description | string | false | 餐食描述 |
| image_url | string | false | 餐食图片URL |

**删除餐食**
```
DELETE /api/meals/:id
```

### 4.3 AI推荐API

**获取AI餐食推荐**
```
POST /api/ai/recommend
```

请求参数：
| 参数名 | 参数类型 | 是否必需 | 描述 |
|-----------|-------------|-------------|-------------|
| meal_type | string | true | 餐食类型（breakfast/lunch/dinner） |
| preferences | string | false | 用户偏好描述 |

响应示例：
```json
{
  "recommendation": {
    "meal": "推荐餐食名称",
    "reason": "推荐理由说明",
    "nutrition_info": "营养信息"
  }
}
```

## 5. 服务器架构图

```mermaid
graph TD
    A[客户端请求] --> B[Express路由层]
    B --> C[中间件层]
    C --> D[控制器层]
    D --> E[服务层]
    E --> F[Supabase客户端]
    E --> G[LLM API客户端]
    F --> H[(Supabase数据库)]
    G --> I[外部LLM服务]
    
    subgraph "Express服务器"
        B
        C
        D
        E
    end
    
    subgraph "数据层"
        F
        H
    end
    
    subgraph "外部服务"
        G
        I
    end
```

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    USER ||--o{ MEAL : adds
    USER ||--o{ RECOMMENDATION_HISTORY : receives
    
    USER {
        uuid id PK
        string email UK
        string password_hash
        string name
        timestamp created_at
        timestamp updated_at
    }
    
    MEAL {
        uuid id PK
        uuid user_id FK
        string name
        string category
        string description
        string image_url
        timestamp created_at
        timestamp updated_at
    }
    
    RECOMMENDATION_HISTORY {
        uuid id PK
        uuid user_id FK
        string meal_name
        string recommendation_type
        string reason
        timestamp created_at
    }
```

### 6.2 数据定义语言

**用户表 (users)**
```sql
-- 创建用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_users_email ON users(email);
```

**餐食表 (meals)**
```sql
-- 创建餐食表
CREATE TABLE meals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(20) NOT NULL CHECK (category IN ('breakfast', 'lunch', 'dinner')),
    description TEXT,
    image_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_meals_user_id ON meals(user_id);
CREATE INDEX idx_meals_category ON meals(category);
CREATE INDEX idx_meals_created_at ON meals(created_at DESC);
```

**推荐历史表 (recommendation_history)**
```sql
-- 创建推荐历史表
CREATE TABLE recommendation_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    meal_name VARCHAR(255) NOT NULL,
    recommendation_type VARCHAR(20) NOT NULL CHECK (recommendation_type IN ('random', 'ai')),
    reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_rec_history_user_id ON recommendation_history(user_id);
CREATE INDEX idx_rec_history_created_at ON recommendation_history(created_at DESC);
```

### 6.3 Supabase权限设置

```sql
-- 授予匿名用户基本读取权限
GRANT SELECT ON meals TO anon;
GRANT SELECT ON recommendation_history TO anon;

-- 授予认证用户完整权限
GRANT ALL PRIVILEGES ON meals TO authenticated;
GRANT ALL PRIVILEGES ON recommendation_history TO authenticated;
GRANT ALL PRIVILEGES ON users TO authenticated;

-- 创建行级安全策略
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendation_history ENABLE ROW LEVEL SECURITY;

-- 餐食数据只能由所有者访问
CREATE POLICY "Users can view own meals" ON meals
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own meals" ON meals
    FOR ALL USING (auth.uid() = user_id);

-- 推荐历史只能由所有者访问
CREATE POLICY "Users can view own recommendation history" ON recommendation_history
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own recommendation history" ON recommendation_history
    FOR ALL USING (auth.uid() = user_id);
```

## 7. 部署配置

### 7.1 环境变量
```bash
# Supabase配置
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_KEY=your_supabase_service_key

# LLM API配置
LLM_API_KEY=your_llm_api_key
LLM_API_URL=your_llm_api_url

# 服务器配置
PORT=3000
NODE_ENV=production
```

### 7.2 构建配置
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "server": "node server/index.js"
  }
}
```