<template>
  <!-- اضافه کردن پس‌زمینه داینامیک در اینجا -->
  <main
    class="questions-page min-h-screen w-full flex flex-col justify-between items-center text-white py-4 px-4 relative overflow-hidden select-none"
    dir="rtl"
  >
    <!-- لایه رویی برای بهتر خوانده شدن متن‌ها روی تصویر پس‌زمینه -->
    <div class="absolute inset-0 bg-black/30 pointer-events-none z-0"></div>

    <!-- هدر بالا -->
    <header
      class="w-full max-w-[1000px] flex justify-between items-center z-10 px-4 md:px-0 relative mb-4"
    >
      <div class="flex items-center gap-3">
        <div
          class="w-10 h-10 bg-blue-950/50 rounded-xl border border-cyan-500/30 flex items-center justify-center p-1 shadow-neon-sm backdrop-blur-md"
        >
          <span class="text-cyan-400 font-bold text-[9px]">آرمانی</span>
        </div>
      </div>

      <h1
        class="text-base md:text-xl font-black text-center text-transparent bg-clip-text bg-gradient-to-l from-white via-cyan-100 to-cyan-300 text-glow-blue hidden sm:block"
      >
        سامانه جامع ارزش گذاری دارایی های نامشهود
      </h1>

      <div
        class="w-10 h-10 rounded-xl bg-blue-950/40 border border-cyan-500/50 flex items-center justify-center shadow-neon-md backdrop-blur-md"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="w-5 h-5 text-cyan-400 animate-pulse"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699-7.31c-.162.162-.315.33-.459.505a12.965 12.965 0 0 0-2.07 1.35M2.397 18.028H4.8v2.403H2.397v-2.403Z"
          />
        </svg>
      </div>
    </header>

    <!-- کانتینر اصلی محتوا -->
    <div class="w-full flex-1 flex justify-center items-center my-2 z-10 relative">
      <Transition name="fade-slide" mode="out-in">
        <!-- بخش لاگین (بدون تغییر در منطق) -->
        <section
          v-if="showLoginRequired"
          key="login-section"
          class="w-full max-w-[460px] glass-card rounded-2xl p-6 border border-cyan-500/20 shadow-neon-lg relative z-20"
        >
          <h2 class="text-xl font-black text-center text-cyan-300 text-glow-blue mb-6">
            {{ isRegisterMode ? 'ثبت نام در سامانه' : 'ورود به حساب کاربری' }}
          </h2>
          <form @submit.prevent="handleAuth" class="space-y-4">
            <div class="flex flex-col gap-1">
              <div
                class="flex items-center border border-cyan-950 rounded-xl bg-[#040f25]/50 focus-within:border-cyan-400 focus-within:shadow-neon-sm transition-all duration-300 overflow-hidden h-[46px]"
              >
                <div
                  class="flex items-center gap-1.5 px-3 h-full bg-cyan-950/40 border-l border-cyan-950/50 text-slate-300 min-w-[110px] justify-center"
                >
                  <span class="text-xs font-semibold whitespace-nowrap">نام کاربری:</span>
                </div>
                <input
                  type="text"
                  v-model="username"
                  required
                  placeholder="شماره همراه یا ایمیل"
                  class="flex-1 bg-transparent px-3 h-full outline-none text-slate-200 placeholder-slate-600 text-xs text-right"
                />
              </div>
            </div>
            <div class="flex flex-col gap-1">
              <div
                class="flex items-center border border-cyan-950 rounded-xl bg-[#040f25]/50 focus-within:border-cyan-400 focus-within:shadow-neon-sm transition-all duration-300 overflow-hidden h-[46px]"
              >
                <div
                  class="flex items-center gap-1.5 px-3 h-full bg-cyan-950/40 border-l border-cyan-950/50 text-slate-300 min-w-[110px] justify-center"
                >
                  <span class="text-xs font-semibold whitespace-nowrap">رمز عبور:</span>
                </div>
                <input
                  type="password"
                  v-model="password"
                  required
                  placeholder="رمز عبور"
                  class="flex-1 bg-transparent px-3 h-full outline-none text-slate-200 placeholder-slate-600 text-xs text-right"
                />
              </div>
            </div>
            <div class="pt-2 space-y-3">
              <button
                type="submit"
                :disabled="authLoading"
                class="w-full h-[46px] rounded-xl bg-gradient-to-l from-cyan-500 to-blue-600 border border-cyan-400 text-white font-bold shadow-neon-lg hover:brightness-110 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 text-xs"
              >
                <span v-if="authLoading" class="loader-spinner"></span>
                <span v-else>{{ isRegisterMode ? 'ثبت نام و ادامه' : 'ورود به حساب کاربری' }}</span>
              </button>
              <div class="flex justify-between items-center text-[10px] px-1 font-bold">
                <button
                  type="button"
                  @click="cancelLogin"
                  class="text-slate-400 hover:text-cyan-400"
                >
                  برگشت
                </button>
                <button
                  type="button"
                  @click="isRegisterMode = !isRegisterMode"
                  class="text-cyan-400 hover:underline"
                >
                  {{ isRegisterMode ? 'ورود' : 'ثبت‌نام' }}
                </button>
              </div>
            </div>
          </form>
        </section>

        <!-- بخش سوالات (مستطیل کشیده و فونت ریز) -->
        <section
          v-else
          key="question-section"
          class="w-full max-w-[700px] glass-card rounded-2xl p-5 md:p-7 relative flex flex-col justify-between border border-cyan-500/20 shadow-neon-lg z-20"
        >
          <div
            class="absolute -top-4.5 left-1/2 -translate-x-1/2 bg-[#020b1e]/90 border border-cyan-500/50 px-5 py-1 rounded-full text-xs font-semibold text-cyan-400 shadow-neon-sm z-30"
          >
            سوال {{ currentQuestionIndex + 1 }} از {{ questions.length }}
          </div>

          <!-- پیشرفت -->
          <div class="w-full mt-1 mb-5 relative z-20">
            <div
              class="w-full h-2 bg-blue-950/80 rounded-full border border-cyan-950 p-[1px] relative overflow-hidden"
            >
              <div
                class="h-full bg-gradient-to-l from-cyan-400 to-blue-600 rounded-full transition-all duration-500 ease-out relative"
                :style="{ width: `${progressPercentage}%` }"
              >
                <div
                  class="absolute top-0 left-0 w-3 h-full bg-white rounded-full shadow-[0_0_10px_#fff] animate-pulse"
                ></div>
              </div>
            </div>
          </div>

          <!-- متن سوال ریز -->
          <div
            class="min-h-[50px] flex items-center justify-center text-center px-2 mb-5 relative z-20"
          >
            <h2 class="text-base md:text-lg font-bold text-slate-100 leading-normal">
              {{ currentQuestion.text }}
            </h2>
          </div>

          <!-- گزینه‌ها ریز -->
          <div class="space-y-2.5 mb-6 relative z-20">
            <div
              v-for="(option, index) in currentQuestion.options"
              :key="index"
              @click.stop="selectOption(option.id)"
              class="option-card group w-full py-2.5 px-4 rounded-xl flex items-center justify-between cursor-pointer transition-all duration-300 border bg-[#040f25]/40 select-none"
              :class="[
                selectedAnswerId === option.id
                  ? 'border-cyan-400 shadow-neon-sm bg-[#041635]/80'
                  : 'border-cyan-950 hover:border-cyan-700/50',
              ]"
            >
              <span
                class="text-xs md:text-sm font-medium"
                :class="[
                  selectedAnswerId === option.id ? 'text-cyan-300 font-bold' : 'text-slate-300',
                ]"
              >
                {{ option.text }}
              </span>
              <div
                class="relative w-4 h-4 rounded-full border border-slate-600 flex items-center justify-center"
              >
                <div
                  class="w-2 h-2 rounded-full bg-cyan-400 transition-all duration-300 scale-0"
                  :class="{ 'scale-100 shadow-[0_0_6px_#22d3ee]': selectedAnswerId === option.id }"
                ></div>
              </div>
            </div>
          </div>

          <!-- دکمه‌های ناوبری تضمین شده -->
          <div
            class="flex justify-between items-center gap-4 mt-2 relative z-30 pointer-events-auto border-t border-cyan-500/10 pt-4"
          >
            <button
              @click.stop="prevQuestion"
              :disabled="isFirstQuestion"
              class="nav-btn px-5 py-2.5 rounded-xl flex items-center gap-1.5 text-xs font-bold transition-all duration-300 border border-cyan-500/30"
              :class="[isFirstQuestion ? 'opacity-30' : 'bg-[#040f25]/80 text-cyan-400']"
            >
              قبلی
            </button>
            <button
              @click.stop="nextQuestion"
              :disabled="!selectedAnswerId"
              class="nav-btn px-7 py-2.5 rounded-xl flex items-center gap-1.5 text-xs font-bold transition-all duration-300 border"
              :class="[
                selectedAnswerId
                  ? 'bg-gradient-to-l from-cyan-500 to-blue-600 text-white shadow-neon-lg'
                  : 'opacity-40 text-slate-400',
              ]"
            >
              {{ isLastQuestion ? 'ثبت نهایی' : 'بعدی' }}
            </button>
          </div>
        </section>
      </Transition>
    </div>

    <footer class="w-full text-center z-10 py-1">
      <p class="text-[10px] text-cyan-600/60 font-medium">
        تمامی حقوق برای شبکه نوآوری آرمانی محفوظ است
      </p>
    </footer>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'

const isLoggedIn = ref(false)
const showLoginRequired = ref(false)
const isRegisterMode = ref(false)
const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const authLoading = ref(false)

const questions = ref([
  {
    id: 1,
    text: 'هدف شما از ارزشگذاری چیست؟',
    options: [
      { id: 'q1_1', text: 'بله، ثبت اختراع فعال دارد' },
      { id: 'q1_2', text: 'خیر، ثبت اختراعی انجام نشده' },
      { id: 'q1_3', text: 'در حال اقدام برای ثبت رسمی' },
      { id: 'q1_4', text: 'نامشخص / در حال بررسی' },
    ],
  },
  {
    id: 2,
    text: 'هدف اصلی شما از فرآیند ارزش‌گذاری این دارایی چیست؟',
    options: [
      { id: 'q2_1', text: 'خرید، فروش یا ادغام کامل فناوری' },
      { id: 'q2_2', text: 'اعطای حق امتیاز استفاده (Licensing)' },
      { id: 'q2_3', text: 'پیگیری حقوقی نقض مالکیت فکری رقبا' },
      { id: 'q2_4', text: 'افزایش سرمایه و ثبت در اسناد رسمی' },
      { id: 'q2_5', text: 'آورده غیرنقدی در شرکت (سهام قرارداد)' },
    ],
  },
  {
    id: 3,
    text: 'مرحله رشد فنی و تجاری‌سازی محصول یا فناوری شما در چه سطحی است؟',
    options: [
      { id: 'q3_1', text: 'صرفاً ایده اولیه یا فرضیه علمی' },
      { id: 'q3_2', text: 'نمونه اولیه مهندسی (MVP) ساخته شده' },
      { id: 'q3_3', text: 'محصول وارد بازار شده و مشتری دارد' },
      { id: 'q3_4', text: 'محصول به بلوغ رسیده و سهم بازار دارد' },
    ],
  },
  {
    id: 4,
    text: 'آیا دارایی شما دارای تاییدیه یا مجوزهای رسمی است؟',
    options: [
      { id: 'q4_1', text: 'بله، تمام مجوزهای حاکمیتی دریافت شده' },
      { id: 'q4_2', text: 'بخشی از تاییدیه‌ها دریافت شده' },
      { id: 'q4_3', text: 'خیر، تاکنون مجوزی دریافت نشده' },
    ],
  },
  {
    id: 5,
    text: 'میزان انحصار فناوری یا خدمات شما چگونه ارزیابی می‌شود؟',
    options: [
      { id: 'q5_1', text: 'کاملاً منحصربه‌فرد در سطح کشور' },
      { id: 'q5_2', text: 'دارای رقبای بسیار محدود و انگشت‌شمار' },
      { id: 'q5_3', text: 'دارای رقبای متعدد داخلی و خارجی' },
      { id: 'q5_4', text: 'مزیت رقابتی خاصی نسبت به دیگران ندارد' },
    ],
  },
])

const currentQuestionIndex = ref(0)
const answers = ref({})
const currentQuestion = computed(() => questions.value[currentQuestionIndex.value])
const selectedAnswerId = computed({
  get: () => answers.value[currentQuestion.value.id] || null,
  set: (val) => {
    answers.value[currentQuestion.value.id] = val
  },
})
const progressPercentage = computed(() =>
  Math.round(((currentQuestionIndex.value + 1) / questions.value.length) * 100),
)
const isFirstQuestion = computed(() => currentQuestionIndex.value === 0)
const isLastQuestion = computed(() => currentQuestionIndex.value === questions.value.length - 1)

function selectOption(id) {
  selectedAnswerId.value = id
}
function nextQuestion() {
  if (!selectedAnswerId.value) return
  if (currentQuestionIndex.value === 1 && !isLoggedIn.value) {
    showLoginRequired.value = true
  } else if (isLastQuestion.value) {
    alert('پاسخ‌ها ثبت شد.')
  } else {
    currentQuestionIndex.value++
  }
}
function prevQuestion() {
  if (!isFirstQuestion.value) currentQuestionIndex.value--
}
function cancelLogin() {
  showLoginRequired.value = false
  currentQuestionIndex.value = 1
}
function handleAuth() {
  authLoading.value = true
  setTimeout(() => {
    authLoading.value = false
    isLoggedIn.value = true
    showLoginRequired.value = false
    currentQuestionIndex.value = 2
  }, 1000)
}
</script>

<style scoped>
.questions-page {
  /* تنظیم تصویر پس‌زمینه جدید شما */
  background-image: url('/bg-space.png');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  background-color: #050b1d; /* فال‌بک رنگ تیره */
}

.glass-card {
  background: rgba(4, 15, 37, 0.65);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.shadow-neon-sm {
  box-shadow: 0 0 10px rgba(34, 211, 238, 0.2);
}
.shadow-neon-md {
  box-shadow: 0 0 15px rgba(34, 211, 238, 0.3);
}
.shadow-neon-lg {
  box-shadow: 0 0 35px rgba(34, 211, 238, 0.15);
}
.text-glow-blue {
  text-shadow: 0 0 8px rgba(34, 211, 238, 0.5);
}

.loader-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
