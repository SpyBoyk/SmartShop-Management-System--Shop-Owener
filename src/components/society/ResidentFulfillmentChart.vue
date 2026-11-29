<template>
  <div class="rounded-xl border border-gray-200 bg-white p-3.5 sm:p-4 dark:border-gray-800 dark:bg-white/[0.03]">
    <div class="mb-2">
      <h3 class="text-theme-sm font-bold text-gray-800 dark:text-white/90">
        Annual Clearance Ratio
      </h3>
      <p class="text-[11px] text-gray-500 dark:text-gray-400">
        Yearly distribution of settled vs outstanding balances
      </p>
    </div>

    <div class="flex flex-col items-center justify-center">
      <VueApexCharts
        v-if="isMounted"
        type="donut"
        height="220"
        :options="donutOptions"
        :series="residentPaymentFulfillmentDonut.series"
      />
    </div>

    <div class="grid grid-cols-3 gap-1.5 pt-3 border-t border-gray-100 dark:border-gray-800 text-center text-theme-xs">
      <div>
        <div class="text-[10px] text-gray-400 font-medium">Paid</div>
        <div class="font-bold text-emerald-600 dark:text-emerald-400">₹{{ residentYearlyStats.totalPaid.toLocaleString('en-IN') }}</div>
      </div>
      <div>
        <div class="text-[10px] text-gray-400 font-medium">Pending</div>
        <div class="font-bold text-amber-600 dark:text-amber-400">₹{{ residentYearlyStats.totalPending.toLocaleString('en-IN') }}</div>
      </div>
      <div>
        <div class="text-[10px] text-gray-400 font-medium">Clearance</div>
        <div class="font-bold text-brand-600 dark:text-brand-400">{{ residentYearlyStats.collectionRate }}%</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { useSocietyStore } from '@/composables/useSocietyStore'

const { residentPaymentFulfillmentDonut, residentYearlyStats } = useSocietyStore()
const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
})

onBeforeUnmount(() => {
  isMounted.value = false
})

const donutOptions = computed(() => ({
  colors: residentPaymentFulfillmentDonut.value.colors,
  chart: {
    fontFamily: 'Outfit, sans-serif',
    type: 'donut',
  },
  labels: residentPaymentFulfillmentDonut.value.labels,
  legend: {
    position: 'bottom',
    fontSize: '11px',
    labels: {
      colors: '#64748B',
    },
  },
  dataLabels: {
    enabled: true,
    formatter: (val: number) => `${Math.round(val)}%`,
  },
  plotOptions: {
    pie: {
      donut: {
        size: '65%',
        labels: {
          show: true,
          total: {
            show: true,
            label: 'Clearance',
            fontSize: '11px',
            color: '#64748B',
            formatter: () => `${residentYearlyStats.value.collectionRate}%`,
          },
        },
      },
    },
  },
  tooltip: {
    y: {
      formatter: (val: number) => `₹${val.toLocaleString('en-IN')}`,
    },
  },
}))
</script>
