# منصة مستر طارق

تدريبات ونماذج امتحانات إنجليزي للصف الأول الثانوي الأزهري، مع دروس A Glimpse of Revelation.

الموقع: https://mr-tarek-english.vercel.app  
لوحة المستر: https://mr-tarek-english.vercel.app/#/teacher

## الملفات

| المكان | اللي فيه |
|---|---|
| `public/data.js` | أسئلة الوحدات والقطع والمحادثات ونماذج الامتحان |
| `public/lessons.js` | دروس A Glimpse of Revelation |
| `public/app.js` | واجهة الطالب |
| `public/teacher.js` | لوحة المستر |
| `public/config.js` | عنوان Supabase والمفتاح العام (publishable) |
| `api/` | فحص قاعدة البيانات، ومهمة يومية تخليها صاحية |
| `supabase/schema.sql` | جداول قاعدة البيانات ودوالها |

مفيش خطوة build: ملفات `public/` بتتنشر زي ما هي.

## النشر

مشروع Vercel اسمه `mr-tarek-english`، والإعدادات في `vercel.json`.

## قاعدة بيانات جديدة

شغّل `supabase/schema.sql`، وبعدين حط الرقم السري للمستر من محرر SQL (ومتكتبوش في أي ملف هنا):

```sql
insert into private.teacher (pass_hash)
values (extensions.crypt('<الرقم السري>', extensions.gen_salt('bf', 10)));
```
