<template>
  <main
    class="relative flex min-h-screen flex-col overflow-hidden bg-[#040d21] font-[Tahoma] bg-cover bg-center bg-no-repeat"
    dir="rtl"
    :style="{ backgroundImage: `url(${bg})` }"
  >
    <!-- لوگو -->
    <header class="absolute right-[40px] top-[25px] z-50">
      <img
        :src="logo"
        alt="logo"
        class="logo-img w-[90px] h-auto transition duration-300 hover:scale-[1.05]"
      />
    </header>

    <!-- عنوان بالای صفحه -->
    <section class="absolute top-[40px] w-full text-center">
      <h1 class="top-title text-[32px] font-bold text-white">
        سامانه ارزش گذاری دارایی های نامشهود
      </h1>
    </section>

    <!-- کانتینر اصلی کارت‌ها -->
    <section
      class="main-container mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center gap-5 px-4"
    >
      <!-- کارت سمت راست (آشنایی با سامانه) -->
      <button
        type="button"
        class="side-card side-card--right group relative h-[300px] w-[250px] cursor-pointer rounded-[34px] bg-[rgba(0,0,51,0.75)] backdrop-blur-[20px] outline-none transition-all duration-[550ms]"
      >
        <span class="inner-glow-right pointer-events-none absolute inset-0 rounded-[34px]"></span>
        <div class="flex flex-col items-center gap-5 card-3d-content">
          <div class="mt-2 flex h-[95px] w-[95px] items-center justify-center">
            <img
              :src="aboutIcon"
              alt="آشنایی با سامانه"
              class="side-icon-img w-full object-contain transition duration-500"
            />
          </div>
          <div class="text-[18px] font-bold text-white card-text-glow">آشنایی با سامانه</div>
        </div>
      </button>

      <!-- کارت وسط (شروع فرایند ارزش گذاری) -->
      <button
        type="button"
        @click="startValuation"
        class="middle-card group relative z-10 h-[400px] w-[300px] cursor-pointer rounded-[30px] bg-[rgba(0,0,51,0.75)] backdrop-blur-[25px] transition-all duration-500"
      >
        <div
          class="absolute top-[30px] left-1/2 -translate-x-1/2 flex h-[250px] w-[250px] justify-center overflow-visible"
        >
          <img :src="rocket" alt="rocket" class="rocket-img w-[250px]" />
        </div>
        <div
          class="mt-[250px] px-4 text-center text-[20px] font-bold text-white card-text-glow leading-normal"
        >
          شروع فرایند <br />
          ارزش گذاری
        </div>
      </button>

      <!-- کارت سمت چپ (ثبت نام / ورود) -->
      <button
        type="button"
        @click="router.push('/login')"
        class="side-card side-card--left group relative h-[300px] w-[250px] cursor-pointer rounded-[34px] bg-[rgba(0,0,51,0.75)] backdrop-blur-[20px] outline-none transition-all duration-[550ms]"
      >
        <span class="inner-glow-left pointer-events-none absolute inset-0 rounded-[34px]"></span>
        <div class="flex flex-col items-center gap-5 card-3d-content">
          <div class="mt-2 flex h-[95px] w-[95px] items-center justify-center">
            <img
              :src="loginIcon"
              alt="ثبت نام"
              class="side-icon-img w-full object-contain transition duration-500"
            />
          </div>
          <div class="text-[18px] font-bold text-white card-text-glow">ثبت نام / ورود</div>
        </div>
      </button>
    </section>

    <!-- فوتر -->
    <footer
      class="footer-text absolute bottom-[15px] left-1/2 -translate-x-1/2 text-center text-[15px] font-bold text-white tracking-[0.5px]"
    >
      تمامی حقوق مادی و معنوی برای شبکه نوآوری آرمانی محفوظ است
    </footer>
  </main>
</template>

<script setup>
import { useRouter } from 'vue-router'

// استفاده از آدرس‌های نسبی مطمئن برای فایل‌های رسانه‌ای
import bg from '../assets/Images/background.png'
import logo from '../assets/Images/لوگو.png'
import rocket from '../assets/Images/موشک.png'
import aboutIcon from '../assets/Images/اشنایی با سامانه.png'
import loginIcon from '../assets/Images/ایکن ورود.png'

const router = useRouter()

function startValuation() {
  router.push('/questions')
}

function goToDashboard() {
  router.push('/dashboard')
}
</script>

<style scoped>
.logo-img {
  filter: drop-shadow(0 0 20px rgba(0, 162, 255, 0.6));
}
.top-title {
  text-shadow: 0 0 20px rgba(0, 162, 255, 0.8);
}
.main-container {
  perspective: 1000px;
}
.middle-card {
  border: 2px solid rgba(0, 200, 255, 0.9);
  box-shadow:
    0 0 30px rgba(0, 162, 255, 0.5),
    inset 0 0 20px rgba(0, 162, 255, 0.3);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.middle-card:hover {
  transform: translateY(-15px) scale(1.03);
  border-color: #ddab49;
  box-shadow:
    0 0 60px rgba(255, 170, 0, 0.8),
    inset 0 0 30px rgba(255, 170, 0, 0.3);
}
.rocket-img {
  filter: drop-shadow(0 0 20px rgba(0, 162, 255, 0.9));
}
.side-card {
  border: 2px solid rgba(0, 200, 255, 0.75);
  box-shadow: 0 0 18px rgba(0, 162, 255, 0.28);
  transform-style: preserve-3d;
  transition: all 0.55s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  top: 50px;
}
.side-card--left {
  transform: perspective(2500px) rotateY(-18deg) scaleX(0.94);
  transform-origin: right center;
}
.side-card--right {
  transform: perspective(2500px) rotateY(18deg) scaleX(0.94);
  transform-origin: left center;
}
.side-card--left:hover {
  transform: perspective(3500px) rotateY(-25deg) scale(1.05);
  border-color: #ffaa00;
  box-shadow: 0 0 35px rgba(255, 170, 0, 0.4);
}
.side-card--right:hover {
  transform: perspective(3500px) rotateY(25deg) scale(1.05);
  border-color: #ffaa00;
  box-shadow: 0 0 35px rgba(255, 170, 0, 0.4);
}
.card-3d-content {
  transform: translateZ(40px);
}
.side-icon-img {
  filter: drop-shadow(0 0 15px rgba(0, 162, 255, 0.7));
}
.side-card:hover .side-icon-img {
  filter: drop-shadow(0 0 20px rgba(255, 170, 0, 0.9));
}
.card-text-glow {
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.4);
}
.inner-glow-right {
  box-shadow:
    inset 2px 0 0 rgba(0, 220, 255, 0.9),
    inset 0 0 18px rgba(0, 180, 255, 0.15);
}
.inner-glow-left {
  box-shadow:
    inset -2px 0 0 rgba(0, 220, 255, 0.9),
    inset 0 0 18px rgba(0, 180, 255, 0.15);
}
.footer-text {
  text-shadow:
    0 0 5px #00a2ff,
    0 0 10px #00a2ff,
    0 0 20px rgba(0, 162, 255, 0.9),
    0 0 30px rgba(0, 162, 255, 0.7);
}

.nodes-bg {
}
</style>
