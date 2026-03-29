import { Router, type Request, type Response } from 'express';
import { getMealRecommendation } from '../services/ai.js';

const router = Router();

/**
 * 获取 AI 餐食推荐
 * POST /api/ai/recommend
 */
router.post('/recommend', async (req: Request, res: Response): Promise<void> => {
  try {
    const { meal_type, preferences, user_meals } = req.body;

    if (!meal_type) {
      res.status(400).json({ error: '请提供餐食类型 (meal_type)' });
      return;
    }

    const recommendation = await getMealRecommendation(meal_type, preferences, user_meals);

    res.status(200).json({ recommendation });
  } catch (error: any) {
    console.error('推荐接口错误:', error);
    res.status(500).json({ error: error.message || '获取推荐失败' });
  }
});

export default router;
