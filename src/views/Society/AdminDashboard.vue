<template>
  <AdminLayout>
    <!-- Standard Responsive PageBreadcrumb -->
    <PageBreadcrumb
      pageTitle="Admin Dashboard"
      homeLabel="Home"
      homePath="/society-admin"
    />

    <!-- Action Toolbar (Role Switcher & Shortcuts) -->
    <div class="mb-4 flex items-center justify-between flex-wrap gap-2">
      <SocietyRoleSwitcher />
      
      <div class="flex items-center gap-2">
        <router-link
          to="/society-config"
          class="px-2.5 py-1.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-theme-xs font-medium shadow-2xs flex items-center gap-1.5 transition"
        >
          <svg class="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          Configure Rates
        </router-link>
        <router-link
          to="/society-approvals"
          class="relative px-2.5 py-1.5 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-theme-xs font-semibold shadow-2xs flex items-center gap-1.5 transition"
        >
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          Approvals
          <span
            v-if="societyStats.pendingApprovalCount > 0"
            class="px-1 py-0.2 text-[9px] bg-rose-500 text-white rounded-full font-bold"
          >
            {{ societyStats.pendingApprovalCount }}
          </span>
        </router-link>
      </div>
    </div>

    <!-- 4 Uniform Metric Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mb-4">
      <!-- Collected (Nov) -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Collected (Nov)</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-tight">
            ₹{{ societyStats.totalCollected.toLocaleString('en-IN') }}
          </div>
          <div class="flex items-center justify-between text-[10px] sm:text-[11px] text-gray-400 mt-1">
            <span>Billed: ₹{{ societyStats.totalBilled.toLocaleString('en-IN') }}</span>
            <span class="text-emerald-600 dark:text-emerald-400 font-semibold">{{ societyStats.overallCollectionRate }}%</span>
          </div>
        </div>
      </div>

      <!-- Pending Dues -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Pending Dues</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-amber-600 dark:text-amber-400 leading-tight">
            ₹{{ societyStats.pendingDues.toLocaleString('en-IN') }}
          </div>
          <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">Due for current month</p>
        </div>
      </div>

      <!-- Overdue Dues -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Overdue Dues</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-rose-600 dark:text-rose-400 leading-tight">
            ₹{{ societyStats.totalOverdueAmount.toLocaleString('en-IN') }}
          </div>
          <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">Includes 5% late penalty</p>
        </div>
      </div>

      <!-- Pending Approvals -->
      <div class="rounded-xl border border-gray-200 bg-white p-3 sm:p-3.5 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider truncate">Pending Approvals</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-purple-600 dark:text-purple-400 leading-tight">
            {{ societyStats.pendingApprovalCount }} Receipts
          </div>
          <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">₹{{ societyStats.pendingApprovalTotal.toLocaleString('en-IN') }} to review</p>
        </div>
      </div>
    </div>

    <!-- Charts Row: Floor Comparison Bar Chart & Monthly Trend Area Chart -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 mb-5">
      <SocietyFloorBarChart />
      <SocietyMonthlyLineChart />
    </div>

    <!-- Floor Filter Selector -->
    <div class="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-white/[0.03] mb-5">
      <div class="flex items-center justify-between gap-2 mb-2.5">
        <div class="flex items-center gap-1.5">
          <span class="font-semibold text-gray-800 dark:text-white/90 text-theme-xs">Select Floor:</span>
          <span class="text-[11px] text-gray-400">All 7 Floors</span>
        </div>
        <button
          @click="selectedFloor = 'all'"
          :class="[
            'px-2.5 py-1 rounded-md text-theme-xs font-semibold transition cursor-pointer',
            selectedFloor === 'all'
              ? 'bg-brand-500 text-white shadow-2xs'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          ]"
        >
          All Floors ({{ residents?.length || 70 }} Flats)
        </button>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5 sm:gap-2">
        <button
          v-for="floor in floorsData"
          :key="floor.floorNumber"
          @click="selectedFloor = floor.floorNumber"
          :class="[
            'p-2.5 rounded-lg border text-left transition cursor-pointer',
            selectedFloor === floor.floorNumber
              ? 'border-brand-500 bg-brand-50/40 dark:bg-brand-500/10 shadow-2xs'
              : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 bg-white dark:bg-transparent'
          ]"
        >
          <div class="flex items-center justify-between mb-0.5">
            <span class="text-theme-xs font-bold text-gray-900 dark:text-white">Floor {{ floor.floorNumber }}</span>
            <span class="text-[9px] font-semibold px-1 py-0.2 rounded" :class="floor.pendingDues > 0 ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'">
              {{ floor.collectionRate }}%
            </span>
          </div>
          <div class="text-theme-xs font-semibold text-gray-700 dark:text-gray-300">
            ₹{{ floor.totalCollected.toLocaleString('en-IN') }}
          </div>
          <div class="text-[10px] text-gray-400">
            Due: ₹{{ floor.pendingDues.toLocaleString('en-IN') }}
          </div>
        </button>
      </div>
    </div>

    <!-- Filter Dropdown & Search Bar for Floor Data Tables -->
    <div class="p-2.5 sm:p-3 bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-gray-800 rounded-xl mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <!-- Status Filter Dropdown -->
      <div class="flex items-center gap-2 w-full sm:w-auto">
        <select
          v-model="selectedStatus"
          class="w-full sm:w-auto h-8 text-theme-xs rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-2.5 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition cursor-pointer"
        >
          <option value="all">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Overdue">Overdue</option>
        </select>
      </div>

      <!-- Search Input (Always on right side) -->
      <div class="relative w-full sm:w-72">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search Flat #, Resident Name, Phone..."
          class="w-full h-8 pl-8 pr-3 text-theme-xs rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white placeholder:text-gray-400 outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition"
        />
        <svg class="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>

    <!-- Active Floor Detail or All Floors Table -->
    <div class="space-y-4">
      <div
        v-for="floor in activeFloorsList"
        :key="floor.floorNumber"
        class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
      >
        <!-- Floor Header -->
        <div class="bg-gray-50/60 dark:bg-white/[0.02] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 dark:border-gray-800">
          <div>
            <div class="flex items-center gap-2">
              <span class="w-5 h-5 rounded flex items-center justify-center bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400 shrink-0">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </span>
              <h2 class="text-theme-sm font-bold text-gray-800 dark:text-white/90">Floor {{ floor.floorNumber }}</h2>
              <span class="text-theme-xs text-gray-500 dark:text-gray-400">({{ floor.totalUnits }} Flats &bull; {{ floor.totalSqFt }} sq.ft)</span>
            </div>
            <div class="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-2.5">
              <span>Owners: <strong class="text-gray-700 dark:text-gray-300">{{ floor.ownerCount }}</strong></span>
              <span>Tenants: <strong class="text-gray-700 dark:text-gray-300">{{ floor.rentedCount }}</strong></span>
              <span>Overdue: <strong :class="floor.overdueAmount > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-gray-500'">₹{{ floor.overdueAmount }}</strong></span>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <div class="text-right">
              <span class="text-[10px] text-gray-400 uppercase font-semibold">Collections</span>
              <div class="text-theme-xs font-bold text-gray-900 dark:text-white">
                ₹{{ floor.totalCollected.toLocaleString('en-IN') }} / ₹{{ floor.totalBilled.toLocaleString('en-IN') }}
              </div>
            </div>
            <div class="w-14 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
              <div
                class="bg-brand-500 h-1.5 rounded-full"
                :style="{ width: `${floor.collectionRate}%` }"
              ></div>
            </div>
          </div>
        </div>

        <!-- Responsive Table with TailAdmin standard formatting -->
        <div class="max-w-full overflow-x-auto custom-scrollbar">
          <table class="min-w-full">
            <thead>
              <tr class="border-b border-gray-100 dark:border-gray-800 text-left bg-gray-50/40 dark:bg-white/[0.01]">
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span>Flat No.</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>Resident Name</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                    </svg>
                    <span>Area &amp; Type</span>
                  </div>
                </th>
                <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <span>Nov Billed</span>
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
                    <span>Outstanding</span>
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
              <tr v-for="flat in floor.flats" :key="flat.flatNumber" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.01] transition">
                <!-- Flat No. (Separate Column replacing Occupancy) -->
                <td class="px-4 py-2.5 whitespace-nowrap">
                  <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300 border border-brand-200/60 dark:border-brand-500/20">
                    Flat {{ flat.flatNumber }}
                  </span>
                </td>

                <!-- Resident Name (Actual Member Name) -->
                <td class="px-4 py-2.5">
                  <div class="flex items-center gap-2.5">
                    <img :src="flat.avatar" class="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-gray-200 dark:border-gray-700 shrink-0" />
                    <div class="min-w-0">
                      <div class="font-bold text-gray-800 text-theme-xs sm:text-theme-sm dark:text-white/90 truncate">
                        {{ flat.name }}
                      </div>
                      <div class="text-[10px] text-gray-400 truncate">{{ flat.phone || flat.email }}</div>
                    </div>
                  </div>
                </td>

                <!-- Area & Type -->
                <td class="px-4 py-2.5 whitespace-nowrap">
                  <span class="font-medium text-gray-700 dark:text-gray-300">{{ flat.flatType }}</span>
                  <span class="block text-[10px] text-gray-400">{{ flat.sqFtArea }} sq.ft</span>
                </td>

                <!-- Nov Billed -->
                <td class="px-4 py-2.5 font-semibold text-gray-800 dark:text-white/90 whitespace-nowrap">
                  ₹{{ flat.currentMonthTotal }}
                </td>

                <!-- Paid -->
                <td class="px-4 py-2.5 font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                  ₹{{ (flat.currentBill ? flat.currentBill.amountPaid : 0) }}
                </td>

                <!-- Outstanding -->
                <td class="px-4 py-2.5 font-bold whitespace-nowrap" :class="flat.totalOutstanding > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-gray-400'">
                  ₹{{ flat.totalOutstanding }}
                  <span v-if="flat.hasOverdue" class="block text-[9px] text-rose-500 font-semibold uppercase">Overdue</span>
                </td>

                <!-- Status -->
                <td class="px-4 py-2.5 whitespace-nowrap">
                  <span
                    class="px-2 py-0.5 text-[10px] font-semibold rounded-full inline-block"
                    :class="{
                      'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300': flat.currentMonthStatus === 'Paid',
                      'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300': flat.currentMonthStatus === 'Pending',
                      'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300': flat.currentMonthStatus === 'Overdue',
                      'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300': flat.currentMonthStatus === 'Partially Paid',
                    }"
                  >
                    {{ flat.currentMonthStatus }}
                  </span>
                </td>

                <!-- Action -->
                <td class="px-4 py-2.5 text-right whitespace-nowrap">
                  <button
                    @click="viewFlatAsResident(flat.flatNumber)"
                    class="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-theme-xs font-medium transition cursor-pointer"
                  >
                    View Flat
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import SocietyRoleSwitcher from '@/components/society/SocietyRoleSwitcher.vue'
import SocietyFloorBarChart from '@/components/society/SocietyFloorBarChart.vue'
import SocietyMonthlyLineChart from '@/components/society/SocietyMonthlyLineChart.vue'
import { useSocietyStore } from '@/composables/useSocietyStore'

const router = useRouter()
const { residents, floorsData, societyStats, setActiveRole, setActiveFlat } = useSocietyStore()

const selectedFloor = ref<number | 'all'>('all')
const searchQuery = ref('')
const selectedStatus = ref<string>('all')

const activeFloorsList = computed(() => {
  let list = floorsData.value
  if (selectedFloor.value !== 'all') {
    list = list.filter(f => f.floorNumber === selectedFloor.value)
  }

  const q = searchQuery.value.trim().toLowerCase()
  const st = selectedStatus.value

  if (!q && st === 'all') {
    return list
  }

  return list.map(floor => {
    const matched = floor.flats.filter(flat => {
      const matchSearch = !q ||
        flat.flatNumber.toLowerCase().includes(q) ||
        flat.name.toLowerCase().includes(q) ||
        (flat.phone && flat.phone.toLowerCase().includes(q)) ||
        (flat.flatType && flat.flatType.toLowerCase().includes(q))

      const matchStatus = st === 'all' || flat.currentMonthStatus === st

      return matchSearch && matchStatus
    })

    return {
      ...floor,
      flats: matched,
    }
  }).filter(floor => floor.flats.length > 0)
})

function viewFlatAsResident(flatNumber: string) {
  setActiveRole('resident')
  setActiveFlat(flatNumber)
  router.push('/society-resident')
}
</script>
