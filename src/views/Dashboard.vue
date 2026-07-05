<template>
  <div
    class="min-h-screen w-full bg-[#050b1d] flex items-center justify-center p-6 font-sans select-none"
    dir="rtl"
  >
    <!-- کانتینر اصلی با افکت شیشه‌ای (Glassmorphism) -->
    <div
      class="relative w-full max-w-6xl h-[85vh] flex gap-6 bg-white/5 backdrop-blur-2xl rounded-[40px] border border-white/10 p-8 shadow-2xl overflow-hidden"
    >
      <!-- سایدبار سمت راست -->
      <aside
        class="w-1/4 h-full flex flex-col items-center bg-black/30 rounded-[30px] border border-white/5 p-6 space-y-6"
      >
        <!-- بخش پروفایل -->
        <div class="flex flex-col items-center space-y-3">
          <div
            class="w-20 h-20 bg-gradient-to-br from-white/20 to-white/5 rounded-full flex items-center justify-center border border-white/20 shadow-xl"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-10 h-10 text-white/40"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <span
            class="text-white/90 text-[11px] font-bold bg-white/10 px-4 py-1.5 rounded-full text-center border border-white/10"
            >شبکه نوآوری آرمانی</span
          >
        </div>

        <!-- منوی ناوبری -->
        <nav class="w-full flex flex-col gap-3">
          <button
            class="w-full py-3 px-4 rounded-xl text-white text-[12px] bg-blue-500/40 border border-blue-400/50 shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all"
          >
            پیشخوان
          </button>
          <button
            class="w-full py-3 px-4 rounded-xl text-white/60 text-[12px] bg-white/5 border border-white/5 hover:bg-white/10 hover:text-white transition-all text-right"
          >
            شروع فرآیند ارزش‌گذاری
          </button>
          <button
            class="w-full py-3 px-4 rounded-xl text-white/60 text-[12px] bg-white/5 border border-white/5 hover:bg-white/10 hover:text-white transition-all text-right"
          >
            آشنایی با سامانه
          </button>
          <button
            class="w-full py-3 px-4 rounded-xl text-white/60 text-[12px] bg-white/5 border border-white/5 hover:bg-white/10 hover:text-white transition-all text-right"
          >
            پشتیبانی
          </button>
          <button
            class="w-full py-3 px-4 rounded-xl text-white/60 text-[12px] bg-white/5 border border-white/5 hover:bg-white/10 hover:text-white transition-all text-right"
          >
            ویرایش حساب کاربری
          </button>
        </nav>

        <!-- لوگوی پایین سایدبار -->
        <div class="mt-auto flex flex-col items-center opacity-40">
          <div
            class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-white text-[10px] border border-white/20"
          >
            LOGO
          </div>
          <span class="text-[9px] text-white/80 text-center mt-2 leading-relaxed"
            >شرکت دانش‌بنیان <br />
            شبکه نوآوری آرمانی</span
          >
        </div>
      </aside>

      <!-- محتوای اصلی سمت چپ -->
      <main class="flex-1 flex flex-col h-full relative">
        <!-- دکمه خروج -->
        <div class="flex justify-start">
          <button class="text-white/30 hover:text-red-400 transition-all transform hover:scale-110">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </button>
        </div>

        <!-- تیتر اصلی -->
        <div class="text-center mt-4">
          <h1
            class="text-3xl font-bold text-white tracking-tight"
            style="text-shadow: 0 0 20px rgba(255, 255, 255, 0.2)"
          >
            به سامانه سجاد خوش آمدید
          </h1>
        </div>

        <!-- کارت‌های دسترسی سریع -->
        <div class="flex-1 flex items-center justify-center gap-8">
          <!-- کارت اعلان‌ها -->
          <div
            class="group w-48 h-40 bg-white/5 hover:bg-white/15 rounded-[35px] border border-white/10 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer hover:-translate-y-2 hover:shadow-2xl"
          >
            <div class="p-4 bg-white/5 rounded-2xl group-hover:bg-white/10 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-12 h-12 text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>
            <span class="text-lg font-bold text-white/90">اعلان‌ها</span>
          </div>

          <!-- کارت سوابق -->
          <div
            class="group w-48 h-40 bg-white/5 hover:bg-white/15 rounded-[35px] border border-white/10 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer hover:-translate-y-2 hover:shadow-2xl"
          >
            <div class="p-4 bg-white/5 rounded-2xl group-hover:bg-white/10 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-12 h-12 text-emerald-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <span class="text-lg font-bold text-white/90">سوابق ارزش‌گذاری</span>
          </div>

          <!-- کارت مالی -->
          <div
            class="group w-48 h-40 bg-white/5 hover:bg-white/15 rounded-[35px] border border-white/10 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer hover:-translate-y-2 hover:shadow-2xl"
          >
            <div class="p-4 bg-white/5 rounded-2xl group-hover:bg-white/10 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-12 h-12 text-amber-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            </div>
            <span class="text-lg font-bold text-white/90">سوابق مالی</span>
          </div>
        </div>

        <!-- دکمه پشتیبانی شناور -->
        <div class="absolute bottom-4 left-4">
          <div
            class="w-14 h-14 bg-blue-600/40 hover:bg-blue-600/60 rounded-full flex items-center justify-center border border-white/20 shadow-lg cursor-pointer transition-all hover:scale-110"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-8 h-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          </div>
        </div>
      </main>
    </div>
    <!-- فوتر -->
    <footer class="absolute bottom-4 text-white/20 text-[10px] tracking-widest">
      تمامی حقوق برای شبکه نوآوری آرمانی محفوظ است
    </footer>
  </div>
</template>

<script setup>
// تمام ایمپورت‌های تصویر حذف شد تا ارور برطرف شود
</script>

<style>
/* فونت تاهوما برای ظاهر فارسی بهتر */
body {
  margin: 0;
  font-family: 'Tahoma', sans-serif;
  overflow: hidden;
}
</style>
