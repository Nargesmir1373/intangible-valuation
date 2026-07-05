<template>
  <main
    class="min-h-screen flex items-center justify-center bg-[#040d21] bg-cover bg-center"
    dir="rtl"
    :style="{ backgroundImage: `url(${bg})` }"
  >
    <div class="login-card">
      <h2 class="title">
        {{ isRegister ? 'ثبت نام در سامانه' : 'ورود به حساب کاربری' }}
      </h2>

      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <label>نام کاربری</label>
          <input v-model="username" type="text" placeholder="شماره همراه یا ایمیل" />
        </div>

        <div class="input-group">
          <label>رمز عبور</label>
          <input v-model="password" type="password" placeholder="رمز عبور" />
        </div>

        <div class="input-group" v-if="isRegister">
          <label>تکرار رمز عبور</label>
          <input v-model="confirmPassword" type="password" placeholder="تکرار رمز عبور" />
        </div>

        <button class="login-btn">
          {{ isRegister ? 'ثبت نام' : 'ورود' }}
        </button>
      </form>

      <div class="bottom">
        <button class="link" @click="router.push('/questions')">بازگشت</button>

        <button class="link" @click="isRegister = !isRegister">
          {{ isRegister ? 'حساب دارید؟ ورود' : 'ثبت نام' }}
        </button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import bg from '@/assets/Images/background.png'

const router = useRouter()

const username = ref('')
const password = ref('')
const confirmPassword = ref('')

const isRegister = ref(false)

function handleLogin() {
  if (username.value === '' || password.value === '') {
    alert('اطلاعات را کامل وارد کنید')
    return
  }

  if (isRegister.value) {
    if (password.value !== confirmPassword.value) {
      alert('رمزها یکسان نیستند')
      return
    }
  }

  // بعدا API اینجا قرار میگیرد

  router.push('/dashboard')
}
</script>

<style scoped>
.login-card {
  width: 480px;

  padding: 40px;

  border-radius: 30px;

  backdrop-filter: blur(20px);

  background: rgba(2, 18, 50, 0.75);

  border: 2px solid #00bfff;

  box-shadow:
    0 0 30px rgba(0, 180, 255, 0.4),
    inset 0 0 20px rgba(0, 180, 255, 0.2);
}

.title {
  text-align: center;

  color: #63e6ff;

  font-size: 28px;

  margin-bottom: 35px;

  text-shadow: 0 0 15px #00cfff;
}

.input-group {
  margin-bottom: 20px;
}

label {
  display: block;

  color: white;

  margin-bottom: 8px;
}

input {
  width: 100%;

  height: 50px;

  border: none;

  outline: none;

  border-radius: 15px;

  padding: 0 15px;

  background: #071a42;

  color: white;

  border: 1px solid #00cfff;
}

input:focus {
  box-shadow: 0 0 15px #00cfff;
}

.login-btn {
  width: 100%;

  height: 55px;

  border: none;

  border-radius: 15px;

  cursor: pointer;

  margin-top: 15px;

  font-size: 18px;

  font-weight: bold;

  color: white;

  background: linear-gradient(90deg, #0099ff, #00d4ff);

  transition: 0.3s;
}

.login-btn:hover {
  box-shadow: 0 0 25px #00d4ff;
}

.bottom {
  display: flex;

  justify-content: space-between;

  margin-top: 25px;
}

.link {
  background: none;

  border: none;

  color: #69dfff;

  cursor: pointer;

  font-size: 15px;
}

.link:hover {
  text-decoration: underline;
}
</style>
