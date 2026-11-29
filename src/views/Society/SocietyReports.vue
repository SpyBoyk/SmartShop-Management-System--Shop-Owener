<template>
  <AdminLayout>
    <!-- Standard Responsive PageBreadcrumb -->
    <PageBreadcrumb
      pageTitle="Financial Reports & Analytics"
      parentLabel="Reports"
      parentPath="/society-admin"
    />

    <div class="mb-4 flex items-center justify-between flex-wrap gap-2">
      <SocietyRoleSwitcher />
      <button
        @click="printReport"
        class="px-3 py-1.5 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-theme-xs font-semibold shadow-2xs flex items-center gap-1.5 transition cursor-pointer"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
        </svg>
        Export / Print
      </button>
    </div>

    <!-- Annual Financial Overview Metrics (Uniform Layout with Icons) -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mb-4">
      <!-- Annual Billed -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Annual Billed</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-tight">
            ₹{{ societyStats.totalAnnualBilled.toLocaleString('en-IN') }}
          </div>
          <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">Across 70 flats &bull; 6 months</p>
        </div>
      </div>

      <!-- Total Inflow -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Total Inflow</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400 leading-tight">
            ₹{{ societyStats.totalAnnualCollected.toLocaleString('en-IN') }}
          </div>
          <div class="flex items-center gap-1 text-[10px] sm:text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-semibold truncate">
            <span>{{ Math.round((societyStats.totalAnnualCollected / societyStats.totalAnnualBilled) * 100) }}% collection efficiency</span>
          </div>
        </div>
      </div>

      <!-- Total Outstanding -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Total Outstanding</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-rose-600 dark:text-rose-400 leading-tight">
            ₹{{ societyStats.totalAnnualPending.toLocaleString('en-IN') }}
          </div>
          <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">Pending dues + late fees</p>
        </div>
      </div>

      <!-- GST Tax Provisioned -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">GST Tax Provisioned</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-brand-600 dark:text-brand-400 leading-tight">
            ₹{{ totalTaxProvisioned.toLocaleString('en-IN') }}
          </div>
          <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">18% GST collected for society</p>
        </div>
      </div>
    </div>

    <!-- Floor-wise Comparative Breakdown Table -->
    <div class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] mb-5">
      <div class="p-3 sm:px-4 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <h2 class="text-theme-sm font-bold text-gray-800 dark:text-white/90 flex items-center gap-2">
          <span class="w-5 h-5 rounded flex items-center justify-center bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400 shrink-0">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </span>
          <span>Floor-Wise Financial Performance (All 7 Floors)</span>
        </h2>
        <div class="relative w-full sm:w-64">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search Floor # or Metric..."
            class="w-full h-8 pl-8 pr-3 text-theme-xs rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white placeholder:text-gray-400 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition"
          />
          <svg class="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div class="max-w-full overflow-x-auto custom-scrollbar">
        <table class="min-w-full">
          <thead>
            <tr class="border-b border-gray-100 dark:border-gray-800 text-left bg-gray-50/50 dark:bg-white/[0.01]">
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>Floor Level</span>
                </div>
              </th>
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                  <span>Flats &amp; Area</span>
                </div>
              </th>
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  <span>Owners vs Tenants</span>
                </div>
              </th>
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span>November Billed</span>
                </div>
              </th>
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Collected</span>
                </div>
              </th>
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-amber-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Pending</span>
                </div>
              </th>
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-rose-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>Overdue</span>
                </div>
              </th>
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-brand-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span>Efficiency Rate</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-800 text-theme-xs">
            <tr v-for="fl in filteredFloors" :key="fl.floorNumber" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.01] transition">
              <td class="px-4 py-2.5 font-bold text-gray-800 text-theme-sm dark:text-white/90">
                Floor {{ fl.floorNumber }}
                <span class="block text-[10px] text-gray-400 font-normal">Level {{ fl.floorNumber }} of 7</span>
              </td>
              <td class="px-4 py-2.5">
                <div class="font-medium text-gray-800 dark:text-white/90">{{ fl.totalUnits }} Units</div>
                <div class="text-[10px] text-gray-400">{{ fl.totalSqFt }} sq.ft total</div>
              </td>
              <td class="px-4 py-2.5 text-[11px]">
                <span class="text-blue-600 dark:text-blue-400 font-medium">{{ fl.ownerCount }} Owners</span> &bull; 
                <span class="text-amber-600 dark:text-amber-400 font-medium">{{ fl.rentedCount }} Tenants</span>
              </td>
              <td class="px-4 py-2.5 font-semibold text-gray-800 dark:text-white/90">
                ₹{{ fl.totalBilled.toLocaleString('en-IN') }}
              </td>
              <td class="px-4 py-2.5 font-semibold text-emerald-600 dark:text-emerald-400">
                ₹{{ fl.totalCollected.toLocaleString('en-IN') }}
              </td>
              <td class="px-4 py-2.5 font-semibold" :class="fl.pendingDues > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-gray-400'">
                ₹{{ fl.pendingDues.toLocaleString('en-IN') }}
              </td>
              <td class="px-4 py-2.5 font-semibold" :class="fl.overdueAmount > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-gray-400'">
                ₹{{ fl.overdueAmount.toLocaleString('en-IN') }}
              </td>
              <td class="px-4 py-2.5">
                <div class="flex items-center gap-1.5">
                  <div class="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                    <div
                      class="bg-brand-500 h-1.5 rounded-full"
                      :style="{ width: `${fl.collectionRate}%` }"
                    ></div>
                  </div>
                  <span class="font-bold text-[11px]" :class="fl.collectionRate >= 75 ? 'text-emerald-600' : 'text-amber-600'">
                    {{ fl.collectionRate }}%
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="bg-gray-50/70 dark:bg-white/[0.02] font-bold text-gray-900 dark:text-white border-t border-gray-100 dark:border-gray-800 text-theme-xs">
              <td class="px-4 py-2.5">Total (7 Floors)</td>
              <td class="px-4 py-2.5">{{ societyStats.totalFlats }} Units</td>
              <td class="px-4 py-2.5">{{ totalOwners }} Owners &bull; {{ totalTenants }} Tenants</td>
              <td class="px-4 py-2.5">₹{{ societyStats.totalBilled.toLocaleString('en-IN') }}</td>
              <td class="px-4 py-2.5 text-emerald-600">₹{{ societyStats.totalCollected.toLocaleString('en-IN') }}</td>
              <td class="px-4 py-2.5 text-amber-600">₹{{ societyStats.pendingDues.toLocaleString('en-IN') }}</td>
              <td class="px-4 py-2.5 text-rose-600">₹{{ societyStats.totalOverdueAmount.toLocaleString('en-IN') }}</td>
              <td class="px-4 py-2.5 text-brand-600">{{ societyStats.overallCollectionRate }}% Overall</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import SocietyRoleSwitcher from '@/components/society/SocietyRoleSwitcher.vue'
import { useSocietyStore } from '@/composables/useSocietyStore'

const { floorsData, societyStats, bills, residents } = useSocietyStore()

const searchQuery = ref('')

const filteredFloors = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return floorsData.value
  return floorsData.value.filter(f =>
    `floor ${f.floorNumber}`.includes(q) ||
    `${f.floorNumber}`.includes(q) ||
    `${f.collectionRate}%`.includes(q) ||
    `${f.totalUnits}`.includes(q)
  )
})

const totalOwners = computed(() => residents.value.filter(r => r.occupancyStatus === 'Owner').length)
const totalTenants = computed(() => residents.value.filter(r => r.occupancyStatus === 'Rented').length)

const totalTaxProvisioned = computed(() => {
  return bills.value.reduce((acc, b) => acc + b.taxAmount, 0)
})

function printReport() {
  window.print()
}
</script>
