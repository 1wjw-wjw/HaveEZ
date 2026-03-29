import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

// 初始化 DeepSeek 客户端
// DeepSeek 的 API 兼容 OpenAI，所以我们可以直接使用 OpenAI 的 SDK，只需修改 baseURL 和 apiKey
const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com/v1', // 更新：通常 DeepSeek API 的 base url 会带有 /v1
  apiKey: process.env.DEEPSEEK_API_KEY || 'sk-542dda1caac049a09c012686edb59568', // 回退方案
});

export const getMealRecommendation = async (
  mealType: string,
  userPreferences: string = '',
  userMeals: any[] = []
) => {
  try {
    // 准备用户餐食列表，作为上下文提供给 AI
    const mealListStr = userMeals.length > 0 
      ? `用户常吃的餐食有：${userMeals.map(m => m.name).join('、')}。` 
      : '用户还没有添加常吃餐食。';
      
    const prompt = `
      你是一个专业的营养师和餐饮推荐助手。请为用户推荐一份${mealType}（早餐/午餐/晚餐）。
      
      用户偏好：${userPreferences || '无特定偏好'}
      ${mealListStr}
      
      请结合用户的偏好和常吃餐食，推荐一份合适的${mealType}，并给出推荐理由和简单的营养分析。
      如果用户有常吃餐食，你可以从中选择，也可以推荐新的餐食。
      
      请以JSON格式返回结果，格式如下：
      {
        "meal": "推荐的餐食名称",
        "reason": "推荐理由（结合用户偏好、当前餐别说明为什么推荐这个）",
        "nutrition_info": "简单的营养说明（如：高蛋白、低脂、富含维生素等）"
      }
    `;

    const completion = await openai.chat.completions.create({
      messages: [{ role: "system", content: "你是一个专业的餐饮推荐助手，只输出JSON格式的结果。" }, { role: "user", content: prompt }],
      model: "deepseek-chat",
      response_format: { type: "json_object" },
    });

    const responseContent = completion.choices[0]?.message?.content;
    if (!responseContent) {
      throw new Error('AI 返回结果为空');
    }

    return JSON.parse(responseContent);
  } catch (error) {
    console.error('DeepSeek API 调用失败:', error);
    throw new Error('获取推荐失败，请稍后重试');
  }
};
