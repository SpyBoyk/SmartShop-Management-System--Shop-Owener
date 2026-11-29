<template>
  <div class="rounded-xl border border-gray-200 bg-white p-3.5 sm:p-4 dark:border-gray-800 dark:bg-white/[0.03]">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
      <div>
        <h3 class="text-theme-sm font-bold text-gray-800 dark:text-white/90">
          Monthly Collections &amp; Billing Trend
        </h3>
        <p class="text-[11px] text-gray-500 dark:text-gray-400">
          6-Month society financial trend (June - November 2026)
        </p>
      </div>

      <div class="flex items-center gap-3 text-[11px]">
        <span class="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
          <span class="w-2 h-2 rounded-full bg-emerald-500"></span> Total Collected
        </span>
        <span class="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300">
          <span class="w-2 h-2 rounded-full bg-indigo-500"></span> Total Billed
        </span>
      </div>
    </div>

    <div class="w-full">
      <VueApexCharts
        v-if="isMounted"
        type="area"
        height="230"
        :options="chartOptions"
        :series="monthlyCollectionTrendChartData.series"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { useSocietyStore } from '@/composables/useSocietyStore'

const { monthlyCollectionTrendChartData } = useSocietyStore()
const isMounted = ref(false)

onMounted(() => {
  isMounted.value = true
})

onBeforeUnmount(() => {
  isMounted.value = false
})

const chartOptions = computed(() => ({
  colors: ['#10B981', '#6366F1'],
  chart: {
    fontFamily: 'Outfit, sans-serif',
    type: 'area',
    toolbar: { show: false },
  },
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth', width: 2 },
  fill: {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.35,
      opacityTo: 0.05,
      stops: [0, 90, 100],
    },
  },
  xaxis: {
    categories: monthlyCollectionTrendChartData.value.categories,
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
      formatter: (val: number) => `₹${(val / 1000).toFixed(0)}k`,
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
