<template>
  <AdminLayout>
    <!-- Standard Responsive PageBreadcrumb -->
    <PageBreadcrumb
      :pageTitle="`Flat ${currentResident.flatNumber} — ${currentResident.name}`"
      parentLabel="Residents"
      :parentPath="isAdmin ? '/society-admin' : undefined"
    />

    <!-- Action Toolbar (Role Switcher & Pay Shortcut) -->
    <div class="mb-4 flex items-center justify-between flex-wrap gap-2">
      <SocietyRoleSwitcher />
      <button
        @click="openPayBillModal(currentMonthBill)"
        class="px-3.5 py-1.5 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-theme-xs font-semibold shadow-2xs flex items-center gap-1.5 transition cursor-pointer"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
        </svg>
        Pay Maintenance
      </button>
    </div>

    <!-- 2 Main Pages / Tabs for Resident (Scrollable on mobile) -->
    <div class="mb-4 flex items-center border-b border-gray-200 dark:border-gray-800 gap-4 sm:gap-6 text-theme-xs overflow-x-auto custom-scrollbar whitespace-nowrap">
      <button
        @click="activePage = 'dashboard'"
        :class="[
          'pb-2.5 font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer shrink-0',
          activePage === 'dashboard'
            ? 'border-brand-500 text-brand-600 dark:text-brand-400'
            : 'border-transparent text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
        ]"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        1. Yearly Payment History &amp; Analytics
      </button>

      <button
        @click="activePage = 'all-data'"
        :class="[
          'pb-2.5 font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer shrink-0',
          activePage === 'all-data'
            ? 'border-brand-500 text-brand-600 dark:text-brand-400'
            : 'border-transparent text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
        ]"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
        2. All Flat Data &amp; Detailed Ledger
      </button>
    </div>

    <!-- ================= PAGE 1: YEARLY PAYMENT HISTORY & ANALYTICS DASHBOARD ================= -->
    <div v-if="activePage === 'dashboard'">
      <!-- Yearly Summary KPI Metrics (Uniform Standard Layout) -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mb-4">
        <!-- Total Yearly Billed -->
        <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Yearly Billed</span>
            <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </span>
          </div>
          <div class="mt-2">
            <div class="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-tight">
              ₹{{ residentYearlyStats.totalBilled.toLocaleString('en-IN') }}
            </div>
            <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">
              Annual maintenance levied
            </p>
          </div>
        </div>

        <!-- Total Paid this Year -->
        <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Total Paid</span>
            <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
          <div class="mt-2">
            <div class="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400 leading-tight">
              ₹{{ residentYearlyStats.totalPaid.toLocaleString('en-IN') }}
            </div>
            <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">
              Settled payments credited
            </p>
          </div>
        </div>

        <!-- Total Pending Dues -->
        <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Pending Dues</span>
            <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0" :class="residentYearlyStats.totalPending > 0 ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400'">
              <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
          </div>
          <div class="mt-2">
            <div class="text-lg sm:text-xl font-bold leading-tight" :class="residentYearlyStats.totalPending > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'">
              ₹{{ residentYearlyStats.totalPending.toLocaleString('en-IN') }}
            </div>
            <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">
              {{ residentYearlyStats.totalPending > 0 ? 'Payment required' : 'Zero dues pending' }}
            </p>
          </div>
        </div>

        <!-- Annual Clearance Rate -->
        <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Clearance Rate</span>
            <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
              <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </span>
          </div>
          <div class="mt-2">
            <div class="text-lg sm:text-xl font-bold text-brand-600 dark:text-brand-400 leading-tight">
              {{ residentYearlyStats.collectionRate }}%
            </div>
            <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">
              Annual clearance percentage
            </p>
          </div>
        </div>
      </div>

      <!-- Proper Charts & Graphs Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-5">
        <!-- Monthly Payment Bar Chart -->
        <div class="lg:col-span-8">
          <ResidentPaymentBarChart />
        </div>

        <!-- Annual Clearance Ratio Donut Chart -->
        <div class="lg:col-span-4">
          <ResidentFulfillmentChart />
        </div>
      </div>

      <!-- Payment History Table with Exact Paid Dates -->
      <div class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] mb-5">
        <div class="px-3 sm:px-4 py-2.5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between flex-wrap gap-2">
          <h3 class="text-theme-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span class="w-5 h-5 rounded flex items-center justify-center bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400 shrink-0">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <span>Settled Payments &amp; Receipts</span>
          </h3>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
            {{ filteredResidentPayments.length }} Recorded Transactions
          </span>
        </div>

        <!-- Filter Dropdown & Search Bar for Settled Payments Table -->
        <div class="px-3 sm:px-4 py-2 bg-gray-50/60 dark:bg-white/[0.02] border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex items-center gap-2 w-full sm:w-auto">
            <select
              v-model="paymentFilterMode"
              class="w-full sm:w-auto h-8 text-theme-xs rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-2.5 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition cursor-pointer"
            >
              <option value="all">All Modes</option>
              <option value="Online UPI">Online UPI</option>
              <option value="Bank Transfer / NEFT">Bank Transfer / NEFT</option>
              <option value="Cash Handover">Cash Handover</option>
              <option value="Cheque">Cheque</option>
            </select>
          </div>
          <div class="relative w-full sm:w-64">
            <input
              v-model="paymentSearchQuery"
              type="text"
              placeholder="Search date, month, ref ID, mode..."
              class="w-full h-8 pl-8 pr-3 text-theme-xs rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white placeholder:text-gray-400 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition"
            />
            <svg class="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div class="max-w-full overflow-x-auto custom-scrollbar">
          <table class="min-w-full text-theme-xs">
            <thead>
              <tr class="border-b border-gray-100 dark:border-gray-800 text-left bg-gray-50/50 dark:bg-white/[0.01]">
                <th class="px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Date Paid</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Billing Month</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>Amount Paid</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <span>Payment Mode</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                    </svg>
                    <span>Ref ID / Handover</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span>Verification Status</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 font-semibold text-gray-600 dark:text-gray-300 text-right whitespace-nowrap">
                  <div class="inline-flex items-center justify-end gap-1.5 w-full">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Receipt Voucher</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
              <tr v-for="pay in filteredResidentPayments" :key="pay.id" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.01] transition">
                <!-- Exact Date Paid -->
                <td class="px-4 py-2.5 whitespace-nowrap">
                  <div class="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-brand-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {{ formatDate(pay.paymentDate) }}
                  </div>
                  <div class="text-[10px] text-gray-400">Credited on record</div>
                </td>

                <!-- Billing Month -->
                <td class="px-4 py-2.5 font-medium text-gray-800 dark:text-gray-200 whitespace-nowrap">
                  {{ pay.month }}
                </td>

                <!-- Amount -->
                <td class="px-4 py-2.5 font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                  ₹{{ pay.amount.toLocaleString('en-IN') }}
                </td>

                <!-- Mode -->
                <td class="px-4 py-2.5 whitespace-nowrap">
                  <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium"
                    :class="pay.isHandedOver ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300' : 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300'"
                  >
                    <span>{{ pay.isHandedOver ? '🤝' : '⚡' }}</span>
                    {{ pay.paymentMode }}
                  </span>
                </td>

                <!-- Reference / Handover -->
                <td class="px-4 py-2.5">
                  <div v-if="pay.isHandedOver" class="text-gray-800 dark:text-gray-200">
                    <span class="font-semibold text-gray-900 dark:text-white">Handed to: {{ pay.recipientName }}</span>
                    <div class="text-[10px] text-gray-400">{{ pay.transactionRef }}</div>
                  </div>
                  <div v-else class="font-mono text-gray-600 dark:text-gray-400 text-[11px]">
                    {{ pay.transactionRef }}
                  </div>
                </td>

                <!-- Status -->
                <td class="px-4 py-2.5 whitespace-nowrap">
                  <span
                    :class="[
                      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold',
                      pay.status === 'Approved'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
                        : pay.status === 'Pending Approval'
                        ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
                        : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400'
                    ]"
                  >
                    <span class="w-1.5 h-1.5 rounded-full" :class="pay.status === 'Approved' ? 'bg-emerald-500' : 'bg-amber-500'"></span>
                    {{ pay.status }}
                  </span>
                </td>

                <!-- Voucher Download -->
                <td class="px-4 py-2.5 text-right whitespace-nowrap">
                  <a
                    href="#download"
                    @click.prevent="alertDownload(pay)"
                    class="inline-flex items-center gap-1 text-[11px] font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400"
                  >
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Receipt
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ================= PAGE 2: ALL FLAT DATA & DETAILED MONTHLY LEDGER ================= -->
    <div v-else>
      <!-- Active Maintenance Rates Breakdown Header -->
      <div class="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] mb-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800 gap-2">
          <div>
            <h2 class="text-theme-sm font-bold text-gray-800 dark:text-white/90">
              Active Monthly Maintenance Rate Card &amp; Rules
            </h2>
            <p class="text-[11px] text-gray-500 dark:text-gray-400">
              Admin configured rates applied to Flat {{ currentResident.flatNumber }} ({{ currentResident.flatType }} &bull; {{ currentResident.sqFtArea }} sq.ft)
            </p>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
              Tax: {{ config.taxRatePercent }}% GST
            </span>
            <span v-if="currentResident.occupancyStatus === 'Rented'" class="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
              Tenant Surcharge: ₹{{ config.tenantSurcharge }}
            </span>
          </div>
        </div>

        <div v-if="currentMonthBill" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-3">
          <div class="bg-gray-50 dark:bg-gray-800/40 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
            <span class="text-[10px] text-gray-400 uppercase font-medium">Base Charge</span>
            <div class="text-theme-sm font-bold text-gray-800 dark:text-white/90 mt-0.5">₹{{ currentMonthBill.baseAmount }}</div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-800/40 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
            <span class="text-[10px] text-gray-400 uppercase font-medium">Area Charge</span>
            <div class="text-theme-sm font-bold text-gray-800 dark:text-white/90 mt-0.5">₹{{ currentMonthBill.sqFtAmount }}</div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-800/40 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
            <span class="text-[10px] text-gray-400 uppercase font-medium">Sinking &amp; Parking</span>
            <div class="text-theme-sm font-bold text-gray-800 dark:text-white/90 mt-0.5">₹{{ currentMonthBill.sinkingFund + currentMonthBill.parkingCharge }}</div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-800/40 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
            <span class="text-[10px] text-gray-400 uppercase font-medium">Tenant Fee</span>
            <div class="text-theme-sm font-bold text-gray-800 dark:text-white/90 mt-0.5">₹{{ currentMonthBill.tenantSurcharge }}</div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-800/40 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
            <span class="text-[10px] text-gray-400 uppercase font-medium">GST Tax ({{ config.taxRatePercent }}%)</span>
            <div class="text-theme-sm font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">₹{{ currentMonthBill.taxAmount }}</div>
          </div>
          <div class="bg-brand-50/60 dark:bg-brand-500/10 p-2.5 rounded-lg border border-brand-200 dark:border-brand-500/20">
            <span class="text-[10px] text-brand-600 dark:text-brand-400 uppercase font-medium">Total / Month</span>
            <div class="text-theme-sm font-bold text-brand-700 dark:text-brand-300 mt-0.5">₹{{ currentMonthBill.totalDue }}</div>
          </div>
        </div>
      </div>

      <!-- Complete All-Time Monthly Ledger Table -->
      <div class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div class="px-3 sm:px-4 py-2.5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between flex-wrap gap-2">
          <h3 class="text-theme-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span class="w-5 h-5 rounded flex items-center justify-center bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400 shrink-0">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            </span>
            <span>All Monthly Statements &amp; Ledger Dues</span>
          </h3>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400">
            {{ filteredResidentBills.length }} Monthly Records
          </span>
        </div>

        <!-- Filter Dropdown & Search Bar for Ledger Statements Table -->
        <div class="px-3 sm:px-4 py-2 bg-gray-50/60 dark:bg-white/[0.02] border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex items-center gap-2 w-full sm:w-auto">
            <select
              v-model="ledgerFilterStatus"
              class="w-full sm:w-auto h-8 text-theme-xs rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-2.5 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
          <div class="relative w-full sm:w-64">
            <input
              v-model="ledgerSearchQuery"
              type="text"
              placeholder="Search billing month, due date..."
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
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Billing Month</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span>Base &amp; Area</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16" />
                    </svg>
                    <span>Taxes &amp; Surcharge</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-rose-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>Late Penalty</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <span>Total Billed</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Paid</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-amber-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Balance</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    <span>Status</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-right text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center justify-end gap-1.5 w-full">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span>Action</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-gray-800 text-theme-xs">
              <tr v-for="b in filteredResidentBills" :key="b.id" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.01] transition">
                <td class="px-4 py-2.5 font-bold text-gray-800 text-theme-sm dark:text-white/90 whitespace-nowrap">
                  {{ b.monthName }}
                  <div class="text-[10px] text-gray-400 font-normal">Due: {{ b.dueDate }}</div>
                </td>
                <td class="px-4 py-2.5 whitespace-nowrap">
                  ₹{{ b.baseAmount + b.sqFtAmount }}
                  <div class="text-[10px] text-gray-400">Sqft: ₹{{ b.sqFtAmount }}</div>
                </td>
                <td class="px-4 py-2.5 whitespace-nowrap">
                  ₹{{ b.taxAmount + b.tenantSurcharge }}
                  <div class="text-[10px] text-gray-400">GST: ₹{{ b.taxAmount }}</div>
                </td>
                <td class="px-4 py-2.5 font-semibold" :class="b.penaltyAmount > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-gray-400'">
                  ₹{{ b.penaltyAmount }}
                </td>
                <td class="px-4 py-2.5 font-bold text-gray-900 dark:text-white">
                  ₹{{ b.totalDue.toLocaleString('en-IN') }}
                </td>
                <td class="px-4 py-2.5 font-semibold text-emerald-600 dark:text-emerald-400">
                  ₹{{ b.amountPaid.toLocaleString('en-IN') }}
                </td>
                <td class="px-4 py-2.5 font-bold" :class="b.balanceDue > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-gray-400'">
                  ₹{{ b.balanceDue.toLocaleString('en-IN') }}
                </td>
                <td class="px-4 py-2.5 whitespace-nowrap">
                  <span
                    :class="[
                      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold',
                      b.status === 'Paid'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
                        : b.status === 'Overdue'
                        ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400'
                        : b.status === 'Partially Paid'
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                        : 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
                    ]"
                  >
                    <span class="w-1.5 h-1.5 rounded-full" :class="b.status === 'Paid' ? 'bg-emerald-500' : (b.status === 'Overdue' ? 'bg-rose-500' : 'bg-amber-500')"></span>
                    {{ b.status }}
                  </span>
                </td>
                <td class="px-4 py-2.5 text-right whitespace-nowrap">
                  <button
                    v-if="b.balanceDue > 0"
                    @click="openPayBillModal(b)"
                    class="px-2.5 py-1 bg-brand-500 hover:bg-brand-600 text-white rounded text-[11px] font-semibold shadow-2xs transition cursor-pointer"
                  >
                    Pay ₹{{ b.balanceDue }}
                  </button>
                  <span v-else class="text-[11px] text-emerald-600 font-medium">Settled</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Payment Submission Modal (Supports Online and In-Person Handover) -->
    <div
      v-if="showPaymentModal"
      class="fixed inset-0 z-99999 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
    >
      <div class="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto custom-scrollbar p-4 sm:p-6 shadow-2xl border border-gray-100 dark:border-gray-800 text-theme-xs">
        <div class="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
          <div>
            <h3 class="font-bold text-gray-900 text-theme-sm dark:text-white">Submit Maintenance Payment</h3>
            <p class="text-[11px] text-gray-500 dark:text-gray-400">Flat {{ currentResident.flatNumber }} &bull; {{ formMonth }}</p>
          </div>
          <button @click="showPaymentModal = false" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            ✕
          </button>
        </div>

        <form @submit.prevent="handlePaymentSubmit" class="space-y-3.5 pt-3">
          <!-- Month & Amount -->
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Billing Month</label>
              <input
                v-model="formMonth"
                type="text"
                readonly
                class="w-full h-9 rounded-lg border border-gray-200 bg-gray-50 dark:bg-gray-800 px-3 text-gray-800 dark:text-gray-200 text-theme-xs outline-none"
              />
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Amount to Pay (₹) *</label>
              <input
                v-model.number="formAmount"
                type="number"
                required
                class="w-full h-9 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent px-3 text-gray-800 dark:text-white font-bold text-theme-xs focus:ring-1 focus:ring-brand-500 outline-none"
              />
            </div>
          </div>

          <!-- Payment Mode -->
          <div>
            <label class="block text-[11px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Payment Method *</label>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              <button
                type="button"
                @click="formPaymentMode = 'Online UPI'; formIsHandedOver = false"
                :class="['p-2 rounded-lg border text-center transition cursor-pointer', formPaymentMode === 'Online UPI' ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold' : 'border-gray-200 dark:border-gray-700']"
              >
                UPI / QR
              </button>
              <button
                type="button"
                @click="formPaymentMode = 'Bank Transfer / NEFT'; formIsHandedOver = false"
                :class="['p-2 rounded-lg border text-center transition cursor-pointer', formPaymentMode === 'Bank Transfer / NEFT' ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold' : 'border-gray-200 dark:border-gray-700']"
              >
                NEFT / IMPS
              </button>
              <button
                type="button"
                @click="formPaymentMode = 'Cheque'; formIsHandedOver = true"
                :class="['p-2 rounded-lg border text-center transition cursor-pointer', formPaymentMode === 'Cheque' ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold' : 'border-gray-200 dark:border-gray-700']"
              >
                Cheque
              </button>
              <button
                type="button"
                @click="formPaymentMode = 'Cash Handover'; formIsHandedOver = true"
                :class="['p-2 rounded-lg border text-center transition cursor-pointer', formPaymentMode === 'Cash Handover' ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold' : 'border-gray-200 dark:border-gray-700']"
              >
                Cash Handover
              </button>
            </div>
          </div>

          <!-- In-person Handover Recipient (Mandatory for Handover) -->
          <div v-if="formIsHandedOver" class="p-3 bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl space-y-2">
            <div class="font-semibold text-amber-800 dark:text-amber-300 text-[11px] flex items-center gap-1">
              <span>⚠️ Handover Recipient Requirement</span>
            </div>
            <p class="text-[10px] text-amber-700 dark:text-amber-400">
              Per society rules, cash or cheque handed over in person must identify the specific committee member or person receiving it.
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <div>
                <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-0.5">Recipient Full Name *</label>
                <input
                  v-model="formRecipientName"
                  type="text"
                  required
                  placeholder="e.g. Mr. Pawale Brother's (Admin)"
                  class="w-full h-8 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2.5 text-theme-xs outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>
              <div>
                <label class="block text-[10px] font-semibold text-gray-700 dark:text-gray-300 mb-0.5">Recipient Phone Number</label>
                <input
                  v-model="formRecipientPhone"
                  type="text"
                  placeholder="+91 98200 xxxxx"
                  class="w-full h-8 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-2.5 text-theme-xs outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>
            </div>
          </div>

          <!-- Transaction Reference -->
          <div>
            <label class="block text-[11px] font-semibold text-gray-700 dark:text-gray-300 mb-1">
              {{ formIsHandedOver ? 'Voucher / Receipt Memo Number' : 'Transaction / UTR Reference ID *' }}
            </label>
            <input
              v-model="formTransactionRef"
              type="text"
              required
              :placeholder="formIsHandedOver ? 'e.g. CASH-MEMO-508' : 'e.g. UPI/1234567890'"
              class="w-full h-9 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent px-3 text-theme-xs outline-none focus:ring-1 focus:ring-brand-500"
            />
          </div>

          <!-- Receipt Upload Proof -->
          <div>
            <label class="block text-[11px] font-semibold text-gray-700 dark:text-gray-300 mb-1">Upload Payment Slip / Screenshot</label>
            <input
              type="file"
              @change="handleFileSelected"
              class="block w-full text-[11px] text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 cursor-pointer"
            />
          </div>

          <div class="flex items-center justify-end gap-2 pt-2 border-t border-gray-100 dark:border-gray-800">
            <button
              type="button"
              @click="showPaymentModal = false"
              class="px-3 py-1.5 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 rounded-lg text-theme-xs font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-4 py-1.5 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-theme-xs font-semibold shadow-2xs cursor-pointer"
            >
              Submit for Admin Approval
            </button>
          </div>
        </form>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import SocietyRoleSwitcher from '@/components/society/SocietyRoleSwitcher.vue'
import ResidentPaymentBarChart from '@/components/society/ResidentPaymentBarChart.vue'
import ResidentFulfillmentChart from '@/components/society/ResidentFulfillmentChart.vue'
import { useSocietyStore, type MaintenanceBill, type PaymentMode } from '@/composables/useSocietyStore'
import { useAuthStore } from '@/composables/useAuthStore'

const { isAdmin } = useAuthStore()

const {
  config,
  currentResident,
  currentResidentBills,
  currentResidentPayments,
  currentResidentOutstanding,
  currentResidentTotalPaid,
  residentYearlyStats,
  submitPayment,
} = useSocietyStore()

const activePage = ref<'dashboard' | 'all-data'>('dashboard')
const showPaymentModal = ref(false)

const paymentSearchQuery = ref('')
const paymentFilterMode = ref<string>('all')

const filteredResidentPayments = computed(() => {
  const q = paymentSearchQuery.value.trim().toLowerCase()
  const mode = paymentFilterMode.value

  return currentResidentPayments.value.filter(p => {
    const matchSearch = !q ||
      p.month.toLowerCase().includes(q) ||
      p.paymentMode.toLowerCase().includes(q) ||
      p.transactionRef.toLowerCase().includes(q) ||
      (p.recipientName && p.recipientName.toLowerCase().includes(q)) ||
      p.paymentDate.toLowerCase().includes(q)

    const matchMode = mode === 'all' || p.paymentMode === mode
    return matchSearch && matchMode
  })
})

const ledgerSearchQuery = ref('')
const ledgerFilterStatus = ref<string>('all')

const filteredResidentBills = computed(() => {
  const q = ledgerSearchQuery.value.trim().toLowerCase()
  const st = ledgerFilterStatus.value

  return currentResidentBills.value.filter(b => {
    const matchSearch = !q ||
      b.monthName.toLowerCase().includes(q) ||
      b.dueDate.toLowerCase().includes(q) ||
      b.month.toLowerCase().includes(q)

    const matchStatus = st === 'all' || b.status === st
    return matchSearch && matchStatus
  })
})

const currentMonthBill = computed(() => {
  return currentResidentBills.value.find(b => b.month === '2026-11') || currentResidentBills.value[0]
})

const pendingResidentSubmissions = computed(() => {
  return currentResidentPayments.value.filter(p => p.status === 'Pending Approval')
})

const formMonth = ref(currentMonthBill.value?.monthName || 'November 2026')
const formAmount = ref(currentMonthBill.value?.balanceDue || 4850)
const formPaymentMode = ref<PaymentMode>('Online UPI')
const formTransactionRef = ref('')
const formIsHandedOver = ref(false)
const formRecipientName = ref("Mr. Pawale Brother's")
const formRecipientPhone = ref('+91 98200 00508')
const formReceiptName = ref('receipt_proof.pdf')

function formatDate(dateStr: string) {
  if (!dateStr) return 'N/A'
  try {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

function openPayBillModal(bill?: MaintenanceBill) {
  const target = bill || currentMonthBill.value
  if (target) {
    formMonth.value = target.monthName
    formAmount.value = target.balanceDue > 0 ? target.balanceDue : target.totalDue
    formTransactionRef.value = `UPI/${Date.now().toString().slice(-8)}`
  }
  showPaymentModal.value = true
}

function handleFileSelected(e: Event) {
  const target = e.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    formReceiptName.value = target.files[0].name
  }
}

function handlePaymentSubmit() {
  submitPayment({
    billId: `bill-${currentResident.value.flatNumber}-${formMonth.value}`,
    flatNumber: currentResident.value.flatNumber,
    residentName: currentResident.value.name,
    floorNumber: currentResident.value.floorNumber,
    month: formMonth.value,
    amount: formAmount.value,
    paymentDate: new Date().toISOString().split('T')[0],
    paymentMode: formPaymentMode.value,
    transactionRef: formTransactionRef.value || `TXN-${Date.now()}`,
    receiptFileName: formReceiptName.value,
    receiptUrl: '/images/receipt-sample.svg',
    isHandedOver: formIsHandedOver.value,
    recipientName: formIsHandedOver.value ? formRecipientName.value : undefined,
    recipientPhone: formIsHandedOver.value ? formRecipientPhone.value : undefined,
  })

  showPaymentModal.value = false
  activePage.value = 'dashboard'
}

function alertDownload(pay: any) {
  alert(`Downloading official society receipt voucher for Flat ${pay.flatNumber} (${pay.month}) - Ref: ${pay.transactionRef}`)
}
</script>
