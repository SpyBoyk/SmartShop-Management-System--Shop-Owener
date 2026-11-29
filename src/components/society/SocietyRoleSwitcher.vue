<template>
  <!-- When logged in as Resident: Read-only Flat Lock (Cannot switch to Admin or see other flats) -->
  <div v-if="isResident" class="flex items-center gap-2 bg-white dark:bg-gray-900 px-3 py-1.5 rounded-xl text-theme-xs border border-gray-200 dark:border-gray-800 shadow-2xs">
    <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
    <span class="font-bold text-gray-900 dark:text-white">Flat {{ currentResident.flatNumber }}</span>
    <span class="text-gray-300 dark:text-gray-600">&bull;</span>
    <span class="text-gray-600 dark:text-gray-300 font-medium truncate max-w-[150px]">{{ currentResident.name }}</span>
    <span class="text-[10px] bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400 font-semibold px-1.5 py-0.5 rounded">
      Resident Session
    </span>
  </div>

  <!-- When logged in as Admin: Verified Society Administrator Session (Strictly login based) -->
  <div v-else class="flex items-center gap-2 bg-white dark:bg-gray-900 px-3 py-1.5 rounded-xl text-theme-xs border border-gray-200 dark:border-gray-800 shadow-2xs">
    <span class="w-2 h-2 rounded-full bg-brand-500"></span>
    <span class="font-bold text-gray-900 dark:text-white">Mr. Pawale Brother's</span>
    <span class="text-gray-300 dark:text-gray-600">&bull;</span>
    <span class="text-[10px] bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400 font-semibold px-1.5 py-0.5 rounded">
      Society Administrator (Flat 508)
    </span>
  </div>
</template>

<script setup lang="ts">
import { useSocietyStore } from '@/composables/useSocietyStore'
import { useAuthStore } from '@/composables/useAuthStore'

const { currentResident } = useSocietyStore()
const { isResident } = useAuthStore()
</script>
