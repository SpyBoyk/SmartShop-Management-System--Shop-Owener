<template>
  <div class="flex items-center justify-between gap-2 mb-3 sm:mb-4 min-w-0">
    <!-- Left: Title with Compact Icon & Subtitle -->
    <div class="min-w-0 flex-1 flex items-center gap-2">
      <span class="w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
        <!-- Admin Dashboard -->
        <svg v-if="pageType === 'dashboard'" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        <!-- Resident / Flat -->
        <svg v-else-if="pageType === 'resident'" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <!-- Payment Approvals -->
        <svg v-else-if="pageType === 'approvals'" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <!-- Reports -->
        <svg v-else-if="pageType === 'reports'" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        <!-- Maintenance Config -->
        <svg v-else-if="pageType === 'config'" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <!-- Default -->
        <svg v-else class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      </span>

      <div class="min-w-0">
        <h2 :class="['font-semibold text-gray-800 dark:text-white/90 truncate leading-tight', titleClass || 'text-xs sm:text-sm md:text-base']">
          {{ pageTitle }}
        </h2>
        <p v-if="subTitle" class="text-[10px] sm:text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 truncate leading-none">
          {{ subTitle }}
        </p>
      </div>
    </div>

    <!-- Right: Single-Line Standard Compact Breadcrumbs with Icons -->
    <nav class="min-w-0 shrink-0">
      <ol class="flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
        <!-- Root Home Item -->
        <li class="flex items-center">
          <router-link
            :to="homePath || '/society-admin'"
            class="inline-flex items-center gap-1 hover:text-brand-500 dark:hover:text-brand-400 transition-colors"
            title="Home"
          >
            <svg class="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span class="hidden xs:inline">{{ homeLabel || 'Home' }}</span>
          </router-link>
        </li>

        <!-- Separator -->
        <li class="text-gray-300 dark:text-gray-600 px-0.2">
          <svg class="w-2.5 h-2.5 stroke-current" viewBox="0 0 17 16" fill="none">
            <path d="M6.0765 12.667L10.2432 8.50033L6.0765 4.33366" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </li>

        <!-- If Parent Link is specified (e.g. Residents -> Flat 102) -->
        <template v-if="parentLabel">
          <li class="flex items-center">
            <router-link
              v-if="parentPath"
              :to="parentPath"
              class="inline-flex items-center gap-1 hover:text-brand-500 dark:hover:text-brand-400 transition-colors"
            >
              <!-- Parent Icon -->
              <svg v-if="parentLabel.toLowerCase().includes('resident')" class="w-2.5 h-2.5 shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <svg v-else-if="parentLabel.toLowerCase().includes('approval')" class="w-2.5 h-2.5 shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <svg v-else-if="parentLabel.toLowerCase().includes('report')" class="w-2.5 h-2.5 shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <svg v-else class="w-2.5 h-2.5 shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
              <span>{{ parentLabel }}</span>
            </router-link>
            <span v-else class="inline-flex items-center gap-1">
              <span>{{ parentLabel }}</span>
            </span>
          </li>
          <li class="text-gray-300 dark:text-gray-600 px-0.2">
            <svg class="w-2.5 h-2.5 stroke-current" viewBox="0 0 17 16" fill="none">
              <path d="M6.0765 12.667L10.2432 8.50033L6.0765 4.33366" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </li>
        </template>

        <!-- Current Page Title -->
        <li class="font-medium text-gray-800 dark:text-white/90 truncate max-w-[100px] xs:max-w-[150px] sm:max-w-[220px]">
          {{ pageTitle }}
        </li>
      </ol>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

interface BreadcrumbProps {
  pageTitle: string
  subTitle?: string
  titleClass?: string
  homeLabel?: string
  homePath?: string
  parentLabel?: string
  parentPath?: string
}

const props = defineProps<BreadcrumbProps>()

const pageType = computed(() => {
  const t = (props.pageTitle || '').toLowerCase()
  const p = (props.parentLabel || '').toLowerCase()
  if (t.includes('admin') || t.includes('dashboard')) return 'dashboard'
  if (t.includes('flat') || p.includes('resident')) return 'resident'
  if (t.includes('approval') || p.includes('approval')) return 'approvals'
  if (t.includes('report') || p.includes('report')) return 'reports'
  if (t.includes('config') || p.includes('maintenance')) return 'config'
  return 'default'
})
</script>
