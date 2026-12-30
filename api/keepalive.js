// Supabase المجاني بيتوقف بعد أسبوع من غير استخدام، فبنلمسه مرة كل يوم.
import { handleSchedule } from '@vercel/schedules';
import { pingDatabase } from './health.js';

export const POST = handleSchedule(async () => {
  if (!(await pingDatabase())) throw new Error('database ping failed');
});
