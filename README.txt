TIFLIQO Digital Studio - تشغيل المشروع
=========================================
1) ثبت Python 3.8+
2) من داخل المجلد شغل:  python app.py
3) الموقع:      http://localhost:5000
   لوحة الإدارة: http://localhost:5000/admin.html  (الرمز الافتراضي: 2468)

الإعدادات (اختيارية) عبر متغيرات البيئة:
   TIFLIQO_ADMIN_PIN    رمز الإدارة
   TIFLIQO_WHATSAPP    رقم الواتساب دولياً مثال: 212612345678

بنية المجلد:
   app.py              الخادم + API
   templates/          الصفحات (index, contact, admin)
   static/css/         التصميم
   static/js/          السكريبتات
   data/               ملف الطلبات (يتنشأ تلقائياً)
