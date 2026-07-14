<template>
  <main
    class="dashboard-container h-screen w-full flex items-center justify-center p-3 md:p-5 relative overflow-hidden select-none bg-cover bg-center bg-no-repeat"
    dir="rtl"
    :style="{ backgroundImage: `url(${bg})` }"
  >
    <div
      class="flex flex-col md:flex-row w-full max-w-[1160px] h-[92vh] gap-4 z-10 relative overflow-hidden"
    >
      <!-- سایدبار -->
      <aside
        class="relative w-full md:w-[255px] bg-[#000f3c66] backdrop-blur-xl rounded-[30px] border border-blue-500/30 flex flex-col items-center py-7 px-5 shadow-[0_0_25px_rgba(0,100,255,0.2)] overflow-hidden"
      >
        <!-- دکمه پاور -->
        <button
          @click="router.push('/login')"
          class="absolute top-4 left-4 text-blue-300 hover:text-red-400 transition-all duration-300 hover:scale-110"
          aria-label="خروج"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            class="w-6 h-6 drop-shadow-[0_0_10px_rgba(96,165,250,0.6)]"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.636 5.636a9 9 0 1 0 12.728 0M12 3v9"
            />
          </svg>
        </button>

        <!-- آواتار -->
        <div
          class="w-20 h-20 rounded-full border-2 border-blue-400/50 flex items-center justify-center mb-3 shadow-[0_0_18px_rgba(96,165,250,0.3)] bg-blue-900/20"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="w-12 h-12 text-blue-300"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>
        </div>

        <!-- نام -->
        <div
          class="bg-blue-950/60 border border-blue-500/40 rounded-full px-4 py-1.5 text-[10px] font-bold text-blue-100 mb-7 tracking-wide shadow-inner text-center"
        >
          شبکه نوآوری آرمانی
        </div>

        <!-- منو -->
        <nav class="w-full space-y-3">
          <button
            class="w-full py-2.5 px-4 rounded-2xl text-white text-[11px] font-black transition-all duration-300 border border-blue-300 bg-gradient-to-l from-blue-600 to-cyan-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
          >
            پیشخوان
          </button>

          <button
            @click="router.push('/questions')"
            class="w-full py-2.5 px-4 rounded-2xl text-blue-100 text-[11px] font-bold transition-all duration-300 border border-blue-500/20 bg-blue-900/30 hover:bg-blue-600/20 hover:border-blue-400"
          >
            شروع فرآیند ارزش‌گذاری
          </button>

          <button
            class="w-full py-2.5 px-4 rounded-2xl text-blue-100 text-[11px] font-bold transition-all duration-300 border border-blue-500/20 bg-blue-900/30 hover:bg-blue-600/20 hover:border-blue-400"
          >
            آشنایی با سامانه
          </button>

          <button
            class="w-full py-2.5 px-4 rounded-2xl text-blue-100 text-[11px] font-bold transition-all duration-300 border border-blue-500/20 bg-blue-900/30 hover:bg-blue-600/20 hover:border-blue-400"
          >
            پشتیبانی
          </button>

          <button
            class="w-full py-2.5 px-4 rounded-2xl text-blue-100 text-[11px] font-bold transition-all duration-300 border border-blue-500/20 bg-blue-900/30 hover:bg-blue-600/20 hover:border-blue-400"
          >
            ویرایش حساب کاربری
          </button>
        </nav>

        <!-- لوگو -->
        <div class="mt-auto pt-6 flex flex-col items-center">
          <img
            :src="logo"
            alt="لوگو"
            class="w-16 h-16 object-contain opacity-95 mb-2 drop-shadow-[0_0_10px_rgba(34,211,238,0.45)]"
          />
          <span class="text-[9px] text-cyan-300 text-center font-bold leading-relaxed">
            شرکت دانش بنیان
            <br />
            شبکه نوآوری آرمانی
          </span>
        </div>
      </aside>

      <!-- پنل اصلی -->
      <section
        class="flex-1 bg-[#000f3c66] backdrop-blur-xl rounded-[30px] border border-blue-500/30 relative flex flex-col px-6 md:px-8 py-6 shadow-[0_0_30px_rgba(0,100,255,0.15)] overflow-hidden"
      >
        <!-- عنوان -->
        <div class="w-full text-center mt-4 mb-10">
          <h2
            class="text-2xl md:text-[34px] font-black text-white drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]"
          >
            به سامانه سجاد خوش آمدید
          </h2>
        </div>

        <!-- سه کارت وسط -->
        <div class="flex-1 flex items-center justify-center">
          <div
            class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-[820px] justify-items-center"
          >
            <!-- کارت 1 -->
            <div class="middle-card group">
              <div class="middle-card__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.4"
                  stroke="currentColor"
                  class="w-12 h-12 md:w-14 md:h-14"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                  />
                </svg>
              </div>
              <span class="middle-card__title">اعلان ها</span>
            </div>

            <!-- کارت 2 -->
            <div class="middle-card group">
              <div class="middle-card__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.4"
                  stroke="currentColor"
                  class="w-12 h-12 md:w-14 md:h-14"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z"
                  />
                </svg>
              </div>
              <span class="middle-card__title">سوابق ارزش گذاری</span>
            </div>

            <!-- کارت 3 -->
            <div class="middle-card group">
              <div class="middle-card__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.4"
                  stroke="currentColor"
                  class="w-12 h-12 md:w-14 md:h-14"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6"
                  />
                </svg>
              </div>
              <span class="middle-card__title">سوابق مالی</span>
            </div>
          </div>
        </div>

        <!-- آیکن پشتیبانی -->
        <div class="absolute bottom-8 left-8 md:bottom-10 md:left-10">
          <img
            :src="supportIcon"
            alt="پشتیبانی"
            class="w-16 h-16 md:w-20 md:h-20 object-contain cursor-pointer hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]"
          />
        </div>
      </section>
    </div>

    <!-- فوتر -->
    <footer class="absolute bottom-3 w-full text-center z-10 pointer-events-none">
      <p class="text-[10px] text-blue-200/40 font-medium tracking-widest">
        تمامی حقوق مادی و معنوی برای شبکه نوآوری آرمانی محفوظ است
      </p>
    </footer>
  </main>
</template>

<script setup>
import { useRouter } from 'vue-router'
import bg from '@/assets/Images/354a8a09-dd24-495a-9c81-677b838dc676.png'
import logo from '@/assets/Images/لوگو.png'
import supportIcon from '@/assets/Images/پشتیبانی.png'

const router = useRouter()
</script>

<style scoped>
.dashboard-container {
  background-attachment: fixed;
  background-color: #020617;
}

.middle-card {
  width: 100%;
  max-width: 210px;
  height: 170px;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.18);
}

.middle-card:hover {
  transform: translateY(-6px);
  background: rgba(255, 255, 255, 0.11);
  border-color: rgba(96, 165, 250, 0.45);
  box-shadow: 0 14px 35px rgba(0, 0, 0, 0.24);
}

.middle-card__icon {
  color: #93c5fd;
  transition: all 0.3s ease;
  filter: drop-shadow(0 0 10px rgba(96, 165, 250, 0.25));
}

.middle-card:hover .middle-card__icon {
  color: #dbeafe;
  filter: drop-shadow(0 0 12px rgba(191, 219, 254, 0.6));
}

.middle-card__title {
  color: #ffffff;
  font-size: 16px;
  font-weight: 800;
  text-align: center;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
}
</style>
