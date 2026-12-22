/* سرویس‌ورکر ساده: فقط برای اینکه مرورگر صفحه را به‌عنوان اپ نصب‌شدنی بشناسد.
   درخواست‌ها همیشه از شبکه می‌آیند تا داده‌ی سفارش‌ها هیچ‌وقت کهنه نشود. */
self.addEventListener('install', function (event) { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (event) { /* از شبکه عبور می‌کند */ });
