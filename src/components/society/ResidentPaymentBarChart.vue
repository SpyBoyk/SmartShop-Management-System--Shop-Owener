<template>
  <div class="rounded-xl border border-gray-200 bg-white p-3.5 sm:p-4 dark:border-gray-800 dark:bg-white/[0.03]">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
      <div>
        <h3 class="text-theme-sm font-bold text-gray-800 dark:text-white/90">
          Yearly Payment History &amp; Monthly Trends
        </h3>
        <p class="text-[11px] text-gray-500 dark:text-gray-400">
          Monthly comparison of billed dues, actual payments made, and remaining balances
        </p>
      </div>

      <div class="flex items-center gap-3 text-[11px]">
        <span class="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
          <span class="w-2.5 h-2.5 rounded-full bg-indigo-500"></span> Billed
        </span>
        <span class="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Paid
        </span>
        <span class="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
          <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Pending
        </span>
      </div>
    </div>

    <div class="w-full">
      <VueApexCharts
        v-if="isMounted"
        type="bar"
        height="240"
        :options="chartOptions"
        :series="residentPaymentHistoryChartData.series"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { useSocietyStore } from '@/composables/useSocietyStore'

const { residentPaymentHistoryChartData } = useSocietyStore()
const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
})

onBeforeUnmount(() => {
  isMounted.value = false
})

const chartOptions = computed(() => ({
  colors: ['#6366F1', '#10B981', '#F59E0B'],
  chart: {
    fontFamily: 'Outfit, sans-serif',
    type: 'bar',
    toolbar: { show: false },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: '45%',
      borderRadius: 4,
    },
  },
  dataLabels: { enabled: false },
  stroke: { show: true, width: 2, colors: ['transparent'] },
  xaxis: {
    categories: residentPaymentHistoryChartData.value.categories,
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: {
      style: {
        fontSize: '11px',
        colors: '#64748B',
      },
    },
  },
  yaxis: {
    labels: {
      style: {
        fontSize: '11px',
        colors: '#64748B',
      },
      formatter: (val: number) => `₹${val.toLocaleString('en-IN')}`,
    },
  },
  grid: {
    borderColor: '#E2E8F0',
    strokeDashArray: 3,
    yaxis: { lines: { show: true } },
  },
  tooltip: {
    y: {
      formatter: (val: number) => `₹${val.toLocaleString('en-IN')}`,
    },
  },
}))
</script>
