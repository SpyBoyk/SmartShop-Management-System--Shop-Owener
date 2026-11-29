<template>
  <AdminLayout>
    <!-- Standard Responsive PageBreadcrumb -->
    <PageBreadcrumb
      pageTitle="Maintenance Configuration"
      parentLabel="Maintenance"
      parentPath="/society-admin"
    />

    <div class="mb-3 flex items-center justify-between flex-wrap gap-2">
      <SocietyRoleSwitcher />
      <router-link
        to="/society-admin"
        class="px-2.5 py-1 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg text-theme-xs font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition"
      >
        Back to Dashboard
      </router-link>
    </div>

    <!-- Active Formula Banner (Compact) -->
    <div class="p-2.5 bg-brand-50/60 dark:bg-brand-500/10 border border-brand-200 dark:border-brand-500/20 rounded-xl mb-3">
      <div class="flex items-center gap-1.5 mb-0.5">
        <svg class="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span class="font-bold text-brand-800 dark:text-brand-200 text-theme-xs">Active Automated Formula</span>
      </div>
      <p class="text-[10px] sm:text-[11px] text-brand-700 dark:text-brand-300 leading-snug">
        Monthly Maintenance = [Base Rate (by BHK) + (Area sq.ft &times; Rate/sq.ft) + Rental Surcharge (if rented) + Sinking Fund + Parking] + Tax ({{ localConfig.taxRatePercent }}% GST) + Overdue Penalties ({{ localConfig.latePaymentPenaltyPercent }}% if unpaid after day {{ localConfig.dueDayOfMonth }}).
      </p>
    </div>

    <form @submit.prevent="handleSaveConfig" class="space-y-3">
      <!-- Section 1: Base Rates by Flat Configuration (BHK) -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03]">
        <h2 class="text-theme-xs font-bold text-gray-800 dark:text-white/90 mb-0.5">1. Base Charges by Flat Configuration (BHK)</h2>
        <p class="text-[10px] text-gray-500 dark:text-gray-400 mb-2.5">Fixed monthly base allocation for amenities, elevator, security, and common lighting.</p>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
          <div class="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-800">
            <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-1">1 BHK Base Rate (₹)</label>
            <input
              type="number"
              v-model.number="localConfig.baseRate1BHK"
              required
              min="0"
              class="w-full h-8 text-theme-xs font-semibold rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p class="text-[9px] text-gray-400 mt-1">Applies to all 1 BHK flats across 7 floors.</p>
          </div>

          <div class="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-800">
            <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-1">2 BHK Base Rate (₹)</label>
            <input
              type="number"
              v-model.number="localConfig.baseRate2BHK"
              required
              min="0"
              class="w-full h-8 text-theme-xs font-semibold rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p class="text-[9px] text-gray-400 mt-1">Applies to all 2 BHK flats across 7 floors.</p>
          </div>

          <div class="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-800">
            <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-1">3 BHK Base Rate (₹)</label>
            <input
              type="number"
              v-model.number="localConfig.baseRate3BHK"
              required
              min="0"
              class="w-full h-8 text-theme-xs font-semibold rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p class="text-[9px] text-gray-400 mt-1">For upgraded larger penthouse units.</p>
          </div>
        </div>
      </div>

      <!-- Section 2: Area-based Rate & Occupancy/Rental Surcharge -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03]">
        <h2 class="text-theme-xs font-bold text-gray-800 dark:text-white/90 mb-0.5">2. Area &amp; Rental Occupancy Rules</h2>
        <p class="text-[10px] text-gray-500 dark:text-gray-400 mb-2.5">Proportional charges based on carpet square-foot area and tenant status.</p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5">
          <div class="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-800">
            <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Rate per Sq.Ft (₹)</label>
            <input
              type="number"
              step="0.1"
              v-model.number="localConfig.ratePerSqFt"
              required
              min="0"
              class="w-full h-8 text-theme-xs font-semibold rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p class="text-[9px] text-gray-400 mt-1">Multiplied by flat sq.ft area.</p>
          </div>

          <div class="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-800">
            <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Tenant Surcharge (₹)</label>
            <input
              type="number"
              v-model.number="localConfig.tenantSurcharge"
              required
              min="0"
              class="w-full h-8 text-theme-xs font-semibold rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p class="text-[9px] text-gray-400 mt-1">Additional charge for rented units.</p>
          </div>

          <div class="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-800">
            <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Sinking Fund Reserve (₹)</label>
            <input
              type="number"
              v-model.number="localConfig.sinkingFund"
              required
              min="0"
              class="w-full h-8 text-theme-xs font-semibold rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p class="text-[9px] text-gray-400 mt-1">Building repair reserve fund.</p>
          </div>

          <div class="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-800">
            <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Parking Maintenance (₹)</label>
            <input
              type="number"
              v-model.number="localConfig.parkingCharge"
              required
              min="0"
              class="w-full h-8 text-theme-xs font-semibold rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p class="text-[9px] text-gray-400 mt-1">Covered parking slot upkeep.</p>
          </div>
        </div>
      </div>

      <!-- Section 3: Taxes, Penalties & Schedule -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03]">
        <h2 class="text-theme-xs font-bold text-gray-800 dark:text-white/90 mb-0.5">3. Taxes, Late Penalties &amp; Due Dates</h2>
        <p class="text-[10px] text-gray-500 dark:text-gray-400 mb-2.5">Statutory GST rates and delinquency penalty charges.</p>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
          <div class="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-800">
            <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Tax / GST Rate (%)</label>
            <input
              type="number"
              v-model.number="localConfig.taxRatePercent"
              required
              min="0"
              max="100"
              class="w-full h-8 text-theme-xs font-semibold rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p class="text-[9px] text-gray-400 mt-1">Standard residential maintenance tax.</p>
          </div>

          <div class="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-800">
            <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Late Payment Penalty (%)</label>
            <input
              type="number"
              v-model.number="localConfig.latePaymentPenaltyPercent"
              required
              min="0"
              max="50"
              class="w-full h-8 text-theme-xs font-semibold rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p class="text-[9px] text-gray-400 mt-1">Compounded on overdue cycles.</p>
          </div>

          <div class="p-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg border border-gray-200 dark:border-gray-800">
            <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Due Day of Month</label>
            <input
              type="number"
              v-model.number="localConfig.dueDayOfMonth"
              required
              min="1"
              max="28"
              class="w-full h-8 text-theme-xs font-semibold rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-brand-500"
            />
            <p class="text-[9px] text-gray-400 mt-1">e.g. 10th of every month.</p>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex items-center justify-between pt-2">
        <button
          type="button"
          @click="resetToDefaults"
          class="px-3 py-1.5 text-theme-xs font-semibold text-gray-500 hover:text-gray-700 dark:hover:text-white transition cursor-pointer"
        >
          Reset to Factory Defaults
        </button>

        <div class="flex items-center gap-2">
          <span v-if="saveSuccessMessage" class="text-theme-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            {{ saveSuccessMessage }}
          </span>

          <button
            type="submit"
            class="px-3.5 py-1.5 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-theme-xs font-semibold shadow-2xs cursor-pointer transition"
          >
            Save &amp; Recalculate All Floors
          </button>
        </div>
      </div>
    </form>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import SocietyRoleSwitcher from '@/components/society/SocietyRoleSwitcher.vue'
import { useSocietyStore, DEFAULT_MAINTENANCE_CONFIG, type MaintenanceConfig } from '@/composables/useSocietyStore'

const { config, saveConfig } = useSocietyStore()

const localConfig = ref<MaintenanceConfig>({ ...config.value })
const saveSuccessMessage = ref('')

function handleSaveConfig() {
  saveConfig(localConfig.value)
  saveSuccessMessage.value = 'Rules updated & all 70 flats recalculated!'
  setTimeout(() => {
    saveSuccessMessage.value = ''
  }, 4000)
}

function resetToDefaults() {
  localConfig.value = { ...DEFAULT_MAINTENANCE_CONFIG }
}
</script>
