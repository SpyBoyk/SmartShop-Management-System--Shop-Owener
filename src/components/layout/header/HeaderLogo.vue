<template>
  <router-link to="/society-admin" @click="closeMobileSidebar" class="lg:hidden flex items-center">
    <img
      src="/images/orchid-logo.png"
      alt="Orchid Residency"
      class="h-10 sm:h-11 w-auto max-w-[170px] object-contain shrink-0 drop-shadow-xs"
    />
  </router-link>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useSidebar } from '@/composables/useSidebar'
const { closeMobileSidebar } = useSidebar()
</script>
