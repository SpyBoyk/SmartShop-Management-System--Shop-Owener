<template>
  <FullScreenLayout>
    <!-- Desktop / Laptop Split View (lg and up) -->
    <div class="hidden lg:flex min-h-screen w-full flex-row bg-white dark:bg-gray-950 text-gray-900 dark:text-white antialiased">
      <!-- Left Panel: Form -->
      <div class="flex flex-col justify-between w-1/2 min-h-screen px-12 py-8 xl:px-16 xl:py-10 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800">
        <!-- Top Utility Bar -->
        <div class="flex items-center justify-between">
          <router-link
            to="/society-admin"
            class="inline-flex items-center text-xs font-medium text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400 transition-colors"
          >
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Portal Dashboard
          </router-link>
        </div>

        <!-- Center Container -->
        <div class="w-full max-w-md mx-auto my-auto py-6">
          <!-- Logo Section (Bigger for Laptop view as requested) -->
          <div class="text-center mb-8">
            <div class="flex justify-center mb-3">
              <img
                src="/images/orchid-logo.png"
                alt="Orchid Residency"
                class="h-24 md:h-28 lg:h-32 w-auto object-contain drop-shadow-md"
              />
            </div>
            <h2 class="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
              Society Maintenance Portal
            </h2>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-sm mx-auto">
              Centralized maintenance billing, payment verification & ledger system
            </p>
          </div>

          <!-- Error Alert Banner -->
          <div
            v-if="errorMessage"
            class="mb-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400"
          >
            <svg class="w-4 h-4 shrink-0 fill-current" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
            <span>{{ errorMessage }}</span>
          </div>

          <!-- Login Form -->
          <form @submit.prevent="handleSubmit" class="space-y-4">
            <!-- Email -->
            <div>
              <label for="email-desktop" class="mb-1.5 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                Email Address or Flat ID <span class="text-rose-500">*</span>
              </label>
              <div class="relative">
                <input
                  v-model="email"
                  type="text"
                  id="email-desktop"
                  required
                  placeholder="e.g. admin@orchid.com or 102"
                  class="h-11 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50/40 dark:bg-gray-800/70 px-4 pl-10 text-xs sm:text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:bg-white dark:focus:bg-gray-900 focus:border-brand-500 focus:outline-hidden focus:ring-4 focus:ring-brand-500/10 transition"
                />
                <svg class="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
            </div>

            <!-- Password -->
            <div>
              <label for="password-desktop" class="mb-1.5 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                Password <span class="text-rose-500">*</span>
              </label>
              <div class="relative">
                <input
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  id="password-desktop"
                  required
                  placeholder="Enter password"
                  class="h-11 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50/40 dark:bg-gray-800/70 px-4 pl-10 pr-11 text-xs sm:text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:bg-white dark:focus:bg-gray-900 focus:border-brand-500 focus:outline-hidden focus:ring-4 focus:ring-brand-500/10 transition"
                />
                <svg class="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xs font-medium cursor-pointer"
                >
                  {{ showPassword ? 'Hide' : 'Show' }}
                </button>
              </div>
            </div>

            <!-- Remember & Forgot Password -->
            <div class="flex items-center justify-between text-xs pt-0.5">
              <label class="flex items-center gap-2 cursor-pointer text-gray-600 dark:text-gray-400 select-none">
                <input
                  type="checkbox"
                  v-model="keepLoggedIn"
                  class="rounded border-gray-300 dark:border-gray-700 text-brand-600 focus:ring-brand-500 h-4 w-4"
                />
                Remember this device
              </label>
              <router-link
                to="/forgot-password"
                class="text-brand-600 hover:text-brand-700 dark:text-brand-400 font-medium"
              >
                Forgot password?
              </router-link>
            </div>

            <!-- Submit Button -->
            <div class="pt-2">
              <button
                type="submit"
                :disabled="isLoading"
                class="flex items-center justify-center w-full px-4 h-11 text-xs sm:text-sm font-semibold text-white transition-all rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-[0.99] shadow-theme-xs hover:shadow-theme-sm disabled:opacity-70 cursor-pointer"
              >
                <span v-if="isLoading" class="inline-block animate-spin mr-2">⟳</span>
                <span>{{ isLoading ? 'Authenticating...' : 'Sign In to Portal' }}</span>
              </button>
            </div>
          </form>
        </div>

        <!-- Bottom Footer -->
        <div class="text-[11px] text-gray-400 text-left pt-3">
          &copy; {{ new Date().getFullYear() }} Orchid Residency. All Rights Reserved.
        </div>
      </div>

      <!-- Right Panel: Pure Unobstructed Twilight Architectural Artwork -->
      <div class="w-1/2 min-h-screen relative overflow-hidden bg-gray-950">
        <img
          src="/images/orchid-twilight.png"
          alt="Orchid Residency at Twilight"
          class="w-full h-full object-cover object-center filter brightness-95"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20 pointer-events-none"></div>
      </div>
    </div>

    <!-- Mobile & Tablet View (< lg): Luxury Full Background Artwork with Floating Glass Card -->
    <div class="flex lg:hidden min-h-screen w-full relative flex-col justify-between items-center p-4 sm:p-6 overflow-x-hidden antialiased">
      <!-- Full-bleed architectural background image -->
      <div class="fixed inset-0 z-0">
        <img
          src="/images/orchid-twilight.png"
          alt="Orchid Residency at Twilight"
          class="w-full h-full object-cover object-center filter brightness-[0.80]"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75 backdrop-blur-[1.5px]"></div>
      </div>

      <!-- Mobile Top Bar -->
      <div class="relative z-10 w-full max-w-md flex items-center justify-between pt-1">
        <router-link
          to="/society-admin"
          class="inline-flex items-center text-[11px] font-semibold px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-white border border-white/20 hover:bg-black/70 transition-colors"
        >
          <svg class="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Portal Dashboard
        </router-link>
        <span class="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/15 backdrop-blur-md text-white/90 border border-white/20">
          7 Floors &bull; 70 Residences
        </span>
      </div>

      <!-- Mobile Center Card -->
      <div class="relative z-10 w-full max-w-md my-auto py-4">
        <div class="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-2xl p-5 sm:p-7 shadow-2xl border border-white/40 dark:border-gray-800">
          <!-- Logo Section -->
          <div class="text-center mb-5">
            <div class="flex justify-center mb-2.5">
              <img
                src="/images/orchid-logo.png"
                alt="Orchid Residency"
                class="h-16 sm:h-20 w-auto object-contain drop-shadow-sm"
              />
            </div>
            <h2 class="text-base sm:text-lg font-bold text-gray-900 dark:text-white tracking-tight">
              Society Maintenance Portal
            </h2>
            <p class="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
              Centralized maintenance billing & ledger system
            </p>
          </div>

          <!-- Error Alert Banner -->
          <div
            v-if="errorMessage"
            class="mb-3.5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400"
          >
            <svg class="w-4 h-4 shrink-0 fill-current" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
            <span>{{ errorMessage }}</span>
          </div>

          <!-- Form -->
          <form @submit.prevent="handleSubmit" class="space-y-3.5">
            <!-- Email -->
            <div>
              <label for="email-mobile" class="mb-1 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                Email Address or Flat ID <span class="text-rose-500">*</span>
              </label>
              <div class="relative">
                <input
                  v-model="email"
                  type="text"
                  id="email-mobile"
                  required
                  placeholder="e.g. admin@orchid.com or 102"
                  class="h-10 sm:h-11 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/70 px-3.5 pl-9 text-xs sm:text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:bg-white dark:focus:bg-gray-900 focus:border-brand-500 focus:outline-hidden focus:ring-2 focus:ring-brand-500/15 transition"
                />
                <svg class="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
            </div>

            <!-- Password -->
            <div>
              <label for="password-mobile" class="mb-1 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                Password <span class="text-rose-500">*</span>
              </label>
              <div class="relative">
                <input
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  id="password-mobile"
                  required
                  placeholder="Enter password"
                  class="h-10 sm:h-11 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50/60 dark:bg-gray-800/70 px-3.5 pl-9 pr-11 text-xs sm:text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:bg-white dark:focus:bg-gray-900 focus:border-brand-500 focus:outline-hidden focus:ring-2 focus:ring-brand-500/15 transition"
                />
                <svg class="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xs font-medium cursor-pointer"
                >
                  {{ showPassword ? 'Hide' : 'Show' }}
                </button>
              </div>
            </div>

            <!-- Remember & Forgot -->
            <div class="flex items-center justify-between text-[11px] pt-0.5">
              <label class="flex items-center gap-1.5 cursor-pointer text-gray-600 dark:text-gray-400 select-none">
                <input
                  type="checkbox"
                  v-model="keepLoggedIn"
                  class="rounded border-gray-300 dark:border-gray-700 text-brand-600 focus:ring-brand-500 h-3.5 w-3.5"
                />
                Remember me
              </label>
              <router-link
                to="/forgot-password"
                class="text-brand-600 hover:text-brand-700 dark:text-brand-400 font-medium"
              >
                Forgot password?
              </router-link>
            </div>

            <!-- Submit -->
            <div class="pt-1.5">
              <button
                type="submit"
                :disabled="isLoading"
                class="flex items-center justify-center w-full px-4 h-10 sm:h-11 text-xs sm:text-sm font-semibold text-white transition-all rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-[0.99] shadow-theme-xs hover:shadow-theme-sm disabled:opacity-70 cursor-pointer"
              >
                <span v-if="isLoading" class="inline-block animate-spin mr-2">⟳</span>
                <span>{{ isLoading ? 'Authenticating...' : 'Sign In to Portal' }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Mobile Footer -->
      <div class="relative z-10 text-[10px] sm:text-[11px] text-white/70 text-center pb-2">
        &copy; {{ new Date().getFullYear() }} Orchid Residency. All Rights Reserved.
      </div>
    </div>
  </FullScreenLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import FullScreenLayout from '@/components/layout/FullScreenLayout.vue'
import { useAuthStore } from '@/composables/useAuthStore'
import { useSocietyStore } from '@/composables/useSocietyStore'

const router = useRouter()
const { login } = useAuthStore()
const { setActiveRole, setActiveFlat } = useSocietyStore()

const email = ref('admin@orchid.com')
const password = ref('Admin@#1234')
const showPassword = ref(false)
const keepLoggedIn = ref(true)
const errorMessage = ref('')
const isLoading = ref(false)

const handleSubmit = () => {
  errorMessage.value = ''
  isLoading.value = true

  const res = login(email.value, password.value, keepLoggedIn.value)
  if (!res.success) {
    isLoading.value = false
    errorMessage.value = res.error || 'Authentication failed. Please verify credentials.'
    return
  }

  setTimeout(() => {
    isLoading.value = false
    if (res.user?.societyRole === 'resident') {
      setActiveRole('resident')
      if (res.user.flatNumber) {
        setActiveFlat(res.user.flatNumber)
      }
      router.push('/society-resident')
    } else {
      setActiveRole('admin')
      router.push('/society-admin')
    }
  }, 150)
}
</script>
