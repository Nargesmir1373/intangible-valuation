<template>
  <main
    class="questions-page min-h-screen w-full flex flex-col justify-between items-center text-white py-4 px-4 relative overflow-hidden select-none bg-cover bg-center bg-no-repeat"
    dir="rtl"
    :style="{ backgroundImage: `url(${bg})` }"
  >
    <div class="absolute inset-0 bg-slate-950/35 pointer-events-none z-0"></div>

    <!-- هدر بالا -->
    <header
      class="w-full max-w-[1120px] flex justify-between items-center z-10 px-2 md:px-0 relative mb-6"
    >
      <!-- عنوان -->
      <h1
        class="text-sm md:text-xl font-black text-center text-transparent bg-clip-text bg-gradient-to-l from-white via-cyan-100 to-cyan-300 text-glow-blue"
      >
        سامانه جامع ارزش گذاری دارایی های نامشهود
      </h1>

      <!-- لوگو سمت راست -->
      <div
        class="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/5 border border-cyan-400/20 backdrop-blur-xl flex items-center justify-center shadow-[0_0_25px_rgba(34,211,238,0.2)] p-2"
      >
        <img :src="logo" alt="لوگو" class="max-w-full max-h-full object-contain" />
      </div>
    </header>

    <!-- کانتینر اصلی محتوا -->
    <div class="w-full flex-1 flex justify-center items-center my-2 z-10 relative">
      <Transition name="fade-slide" mode="out-in">
        <!-- بخش لاگین -->
        <section
          v-if="showLoginRequired"
          key="login-section"
          class="w-full max-w-[520px] glass-card rounded-[28px] p-7 md:p-8 relative z-20"
        >
          <h2 class="text-xl md:text-2xl font-black text-center text-cyan-300 text-glow-blue mb-7">
            {{ isRegisterMode ? 'ثبت نام در سامانه' : 'ورود به حساب کاربری' }}
          </h2>

          <form @submit.prevent="handleAuth" class="space-y-4">
            <div
              class="flex items-center border border-white/10 rounded-xl bg-white/[0.04] focus-within:border-cyan-400/60 transition-all duration-300 overflow-hidden h-[48px]"
            >
              <div
                class="flex items-center px-3 h-full bg-white/[0.03] border-l border-white/10 text-slate-300 min-w-[110px] justify-center"
              >
                <span class="text-xs font-semibold whitespace-nowrap">نام کاربری:</span>
              </div>
              <input
                type="text"
                v-model="username"
                required
                placeholder="شماره همراه یا ایمیل"
                class="flex-1 bg-transparent px-3 h-full outline-none text-slate-200 placeholder-slate-500 text-xs text-right"
              />
            </div>

            <div
              class="flex items-center border border-white/10 rounded-xl bg-white/[0.04] focus-within:border-cyan-400/60 transition-all duration-300 overflow-hidden h-[48px]"
            >
              <div
                class="flex items-center px-3 h-full bg-white/[0.03] border-l border-white/10 text-slate-300 min-w-[110px] justify-center"
              >
                <span class="text-xs font-semibold whitespace-nowrap">رمز عبور:</span>
              </div>
              <input
                type="password"
                v-model="password"
                required
                placeholder="رمز عبور"
                class="flex-1 bg-transparent px-3 h-full outline-none text-slate-200 placeholder-slate-500 text-xs text-right"
              />
            </div>

            <div class="pt-3 space-y-3">
              <button
                type="submit"
                :disabled="authLoading"
                class="w-full h-[48px] rounded-xl bg-gradient-to-l from-cyan-500 to-blue-600 border border-cyan-300/40 text-white font-bold shadow-neon-lg hover:brightness-110 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 text-sm"
              >
                <span v-if="authLoading" class="loader-spinner"></span>
                <span v-else>{{ isRegisterMode ? 'ثبت نام و ادامه' : 'ورود به حساب کاربری' }}</span>
              </button>

              <div class="flex justify-between items-center text-[11px] px-1 font-bold">
                <button
                  type="button"
                  @click="cancelLogin"
                  class="text-slate-400 hover:text-cyan-400 transition"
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

        <!-- بخش سوالات -->
        <section
          v-else
          key="question-section"
          class="w-full max-w-[860px] glass-card rounded-[30px] p-6 md:p-8 relative flex flex-col justify-between z-20"
        >
          <div
            class="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#061224]/90 border border-cyan-400/40 px-5 py-1.5 rounded-full text-xs font-semibold text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.25)] z-30 backdrop-blur-md"
          >
            سوال {{ currentQuestionIndex + 1 }} از {{ questions.length }}
          </div>

          <!-- پیشرفت -->
          <div class="w-full mt-3 mb-6 relative z-20">
            <div
              class="w-full h-2.5 bg-white/[0.05] rounded-full border border-white/10 p-[2px] relative overflow-hidden"
            >
              <div
                class="h-full bg-gradient-to-l from-cyan-400 to-blue-600 rounded-full transition-all duration-500 ease-out relative"
                :style="{ width: `${progressPercentage}%` }"
              ></div>
            </div>
          </div>

          <!-- متن سوال -->
          <div
            class="min-h-[72px] flex items-center justify-center text-center px-3 mb-6 relative z-20"
          >
            <h2 class="text-lg md:text-xl font-bold text-slate-100 leading-9">
              {{ currentQuestion.text }}
            </h2>
          </div>

          <!-- گزینه‌ها -->
          <div class="space-y-3 mb-7 relative z-20">
            <div
              v-for="(option, index) in currentQuestion.options"
              :key="index"
              @click.stop="selectOption(option.id)"
              class="option-card group w-full py-3.5 px-4 md:px-5 rounded-2xl flex items-center justify-between cursor-pointer transition-all duration-300 border select-none"
              :class="[
                selectedAnswerId === option.id
                  ? 'border-cyan-400 bg-cyan-900/20 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                  : 'border-white/10 bg-white/[0.04] hover:bg-white/[0.07] hover:border-cyan-400/30',
              ]"
            >
              <span
                class="text-sm md:text-base"
                :class="[
                  selectedAnswerId === option.id ? 'text-cyan-200 font-bold' : 'text-slate-200',
                ]"
              >
                {{ option.text }}
              </span>

              <div
                class="relative w-5 h-5 rounded-full border border-slate-500 flex items-center justify-center bg-black/10"
              >
                <div
                  class="w-2.5 h-2.5 rounded-full bg-cyan-400 transition-all duration-300 scale-0"
                  :class="{ 'scale-100 shadow-[0_0_8px_#22d3ee]': selectedAnswerId === option.id }"
                ></div>
              </div>
            </div>
          </div>

          <!-- دکمه‌های ناوبری -->
          <div
            class="flex justify-between items-center gap-4 mt-2 relative z-30 pointer-events-auto border-t border-white/10 pt-5"
          >
            <!-- قبلی سمت راست -->
            <button
              @click.stop="prevQuestion"
              :disabled="isFirstQuestion"
              class="nav-btn px-6 py-3 rounded-xl flex items-center gap-1.5 text-sm font-bold transition-all duration-300 border order-1"
              :class="[
                isFirstQuestion
                  ? 'opacity-30 border-white/10 text-slate-500'
                  : 'bg-white/[0.05] text-cyan-300 border-cyan-400/20 hover:bg-white/[0.08]',
              ]"
            >
              قبلی
            </button>

            <!-- بعدی سمت چپ -->
            <button
              @click.stop="nextQuestion"
              :disabled="!selectedAnswerId"
              class="nav-btn px-8 py-3 rounded-xl flex items-center gap-1.5 text-sm font-bold transition-all duration-300 border order-2"
              :class="[
                selectedAnswerId
                  ? 'bg-gradient-to-l from-cyan-500 to-blue-600 text-white border-cyan-300/30 shadow-neon-lg hover:brightness-110'
                  : 'opacity-40 text-slate-400 border-white/10',
              ]"
            >
              {{ isLastQuestion ? 'ثبت نهایی' : 'بعدی' }}
            </button>
          </div>
        </section>
      </Transition>
    </div>

    <footer class="w-full text-center z-10 py-1">
      <p class="text-[10px] text-cyan-500/60 font-medium">
        تمامی حقوق برای شبکه نوآوری آرمانی محفوظ است
      </p>
    </footer>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import bg from '@/assets/Images/354a8a09-dd24-495a-9c81-677b838dc676.png'
import logo from '@/assets/Images/لوگو.png'

const isLoggedIn = ref(false)
const showLoginRequired = ref(false)
const isRegisterMode = ref(false)
const username = ref('')
const password = ref('')
const authLoading = ref(false)

const questions = ref([
  {
    id: 1,
    text: 'هدف شما از ارزشگذاری چیست؟',
    options: [
      { id: 'q1_1', text: 'بله، ثبت اختراع فعال دارد' },
      { id: 'q1_2', text: 'خیر، ثبت اختراعی انجام نشده' },
      { id: 'q1_3', text: '	ثبت در اسناد حسابداری' },
      { id: 'q1_4', text: '	خرید و فروش' },
    ],
  },
  {
    id: 2,
    text: 'هدف اصلی شما از فرآیند ارزش‌گذاری این دارایی چیست؟',
    options: [
      { id: 'q2_1', text: '	اعطای حق امتیاز' },
      { id: 'q2_2', text: '	آورده غیرنقدی در شرکت (سهام قرارداد)' },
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
  background-attachment: fixed;
  background-color: #020617;
}

.glass-card {
  background: linear-gradient(135deg, rgba(4, 15, 37, 0.7), rgba(10, 25, 50, 0.5));
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(34, 211, 238, 0.25); /* حاشیه آبی نئونی محو */
  box-shadow:
    0 15px 45px rgba(0, 0, 0, 0.45),
    0 0 25px rgba(34, 211, 238, 0.15),
    /* هاله آبی نئونی */ inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.shadow-neon-lg {
  box-shadow:
    0 0 35px rgba(34, 211, 238, 0.18),
    0 10px 40px rgba(0, 0, 0, 0.3);
}

.text-glow-blue {
  text-shadow: 0 0 12px rgba(34, 211, 238, 0.5);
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

.loader-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.25);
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
