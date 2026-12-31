// رابط الموقع المنشور، يمكن تغييره من متغيرات البيئة
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://nine-soft.com').replace(/\/+$/, '')
