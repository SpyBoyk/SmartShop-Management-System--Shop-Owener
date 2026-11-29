<template>
  <AdminLayout>
    <!-- Standard Responsive PageBreadcrumb -->
    <PageBreadcrumb
      pageTitle="Payment Approvals"
      parentLabel="Approvals"
      parentPath="/society-admin"
    />

    <div class="mb-4 flex items-center justify-between flex-wrap gap-2">
      <SocietyRoleSwitcher />
      <router-link
        to="/society-admin"
        class="px-2.5 py-1.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg text-theme-xs font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition"
      >
        Back to Dashboard
      </router-link>
    </div>

    <!-- Filter KPI Cards (Uniform Layout with Icons) -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5 mb-4">
      <!-- Awaiting Verification -->
      <button
        type="button"
        @click="statusFilter = 'Pending Approval'"
        :class="[
          'rounded-xl border p-3 sm:p-3.5 text-left transition cursor-pointer flex flex-col justify-between',
          statusFilter === 'Pending Approval'
            ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-500/10 shadow-2xs'
            : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-white/[0.03] hover:border-gray-300 dark:hover:border-gray-700'
        ]"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider truncate">Awaiting Verification</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-tight">
            {{ pendingCount }} Submissions
          </div>
          <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">₹{{ pendingSum.toLocaleString('en-IN') }} to review</p>
        </div>
      </button>

      <!-- Approved Records -->
      <button
        type="button"
        @click="statusFilter = 'Approved'"
        :class="[
          'rounded-xl border p-3 sm:p-3.5 text-left transition cursor-pointer flex flex-col justify-between',
          statusFilter === 'Approved'
            ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-500/10 shadow-2xs'
            : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-white/[0.03] hover:border-gray-300 dark:hover:border-gray-700'
        ]"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider truncate">Approved Records</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-tight">
            {{ approvedCount }} Records
          </div>
          <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">Credited to society ledger</p>
        </div>
      </button>

      <!-- All Submissions -->
      <button
        type="button"
        @click="statusFilter = 'all'"
        :class="[
          'rounded-xl border p-3 sm:p-3.5 text-left transition cursor-pointer flex flex-col justify-between',
          statusFilter === 'all'
            ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/10 shadow-2xs'
            : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-white/[0.03] hover:border-gray-300 dark:hover:border-gray-700'
        ]"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] sm:text-[11px] font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider truncate">All Submissions</span>
          <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </span>
        </div>
        <div class="mt-2">
          <div class="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-tight">
            {{ payments.length }} Records
          </div>
          <p class="text-[10px] sm:text-[11px] text-gray-400 mt-1 truncate">Complete audit trail</p>
        </div>
      </button>
    </div>

    <!-- Table of Submissions -->
    <div class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      <div class="p-3 sm:px-4 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <h2 class="text-theme-sm font-bold text-gray-800 dark:text-white/90 flex items-center gap-2">
          <span class="w-5 h-5 rounded flex items-center justify-center bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400 shrink-0">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </span>
          <span>{{ statusFilter === 'Pending Approval' ? 'Pending Approval Queue' : (statusFilter === 'Approved' ? 'Approved Payment Archive' : 'All Payment Transactions') }}</span>
        </h2>
        <div class="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
          <select
            v-model="modeFilter"
            class="w-full sm:w-auto h-8 px-2.5 text-theme-xs rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 cursor-pointer"
          >
            <option value="all">All Modes</option>
            <option value="Online UPI">Online UPI</option>
            <option value="Bank Transfer / NEFT">Bank Transfer / NEFT</option>
            <option value="Cash Handover">Cash Handover</option>
            <option value="Cheque">Cheque</option>
          </select>
          <div class="relative w-full sm:w-64">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Search Flat #, Name, Ref..."
              class="w-full h-8 pl-8 pr-2.5 text-theme-xs rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
            />
            <svg class="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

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
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span>Amount &amp; Month</span>
                </div>
              </th>
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <span>Payment Method</span>
                </div>
              </th>
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>Handover Recipient</span>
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
              <th class="px-4 py-2.5 text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <span>Audit Trail</span>
                </div>
              </th>
              <th class="px-4 py-2.5 text-right text-theme-xs font-semibold text-gray-600 dark:text-gray-300 whitespace-nowrap">
                <div class="inline-flex items-center justify-end gap-1.5 w-full">
                  <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>Action</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-800 text-theme-xs">
            <tr v-for="pay in filteredPayments" :key="pay.id" class="hover:bg-gray-50/50 dark:hover:bg-white/[0.01] transition">
              <td class="px-4 py-2.5 whitespace-nowrap">
                <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300 border border-brand-200/60 dark:border-brand-500/20">
                  Flat {{ pay.flatNumber }}
                </span>
                <span class="block text-[10px] text-gray-400">Floor {{ pay.floorNumber }}</span>
              </td>
              <td class="px-4 py-2.5">
                <div class="font-bold text-gray-800 text-theme-xs sm:text-theme-sm dark:text-white/90">
                  {{ pay.residentName }}
                </div>
                <div class="text-[10px] text-gray-400 font-mono">{{ pay.transactionRef }}</div>
              </td>
              <td class="px-4 py-2.5">
                <div class="font-bold text-theme-sm text-gray-800 dark:text-white/90">₹{{ pay.amount.toLocaleString('en-IN') }}</div>
                <div class="text-[10px] text-gray-400">{{ pay.month }} &bull; {{ pay.paymentDate }}</div>
              </td>
              <td class="px-4 py-2.5">
                <div class="font-medium text-theme-xs text-gray-800 dark:text-white/90 flex items-center gap-1">
                  <span class="w-1.5 h-1.5 rounded-full" :class="pay.isHandedOver ? 'bg-amber-500' : 'bg-blue-500'"></span>
                  {{ pay.paymentMode }}
                </div>
                <div v-if="pay.receiptFileName" class="text-[10px] text-brand-600 dark:text-brand-400 mt-0.5">
                  {{ pay.receiptFileName }}
                </div>
              </td>
              <td class="px-4 py-2.5">
                <div v-if="pay.isHandedOver && pay.recipientName" class="p-1.5 rounded-md bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-theme-xs">
                  <span class="block text-[9px] uppercase font-bold text-amber-700 dark:text-amber-400">Received By</span>
                  <span class="font-semibold text-amber-900 dark:text-amber-200">{{ pay.recipientName }}</span>
                  <span v-if="pay.recipientPhone" class="block text-[10px] text-amber-600 dark:text-amber-400">{{ pay.recipientPhone }}</span>
                </div>
                <span v-else class="text-theme-xs text-gray-400">— Direct Payment —</span>
              </td>
              <td class="px-4 py-2.5">
                <span
                  class="px-2 py-0.5 text-[10px] font-semibold rounded-full inline-block"
                  :class="{
                    'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300': pay.status === 'Approved',
                    'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300': pay.status === 'Pending Approval',
                    'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300': pay.status === 'Rejected',
                  }"
                >
                  {{ pay.status }}
                </span>
              </td>
              <td class="px-4 py-2.5 text-[11px] text-gray-500">
                <div v-if="pay.reviewedBy">
                  <span class="font-medium text-gray-700 dark:text-gray-300">{{ pay.reviewedBy }}</span>
                  <div class="text-[10px] text-gray-400">{{ pay.adminRemarks || 'Verified' }}</div>
                </div>
                <span v-else class="text-amber-600 dark:text-amber-400 italic">Pending Review</span>
              </td>
              <td class="px-4 py-2.5 text-right">
                <div v-if="pay.status === 'Pending Approval'" class="flex items-center justify-end gap-1.5">
                  <button
                    @click="openActionModal(pay, 'approve')"
                    class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-theme-xs font-semibold transition cursor-pointer"
                  >
                    Approve
                  </button>
                  <button
                    @click="openActionModal(pay, 'reject')"
                    class="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-theme-xs font-semibold transition cursor-pointer"
                  >
                    Reject
                  </button>
                </div>
                <span v-else class="text-[11px] font-semibold text-gray-400">
                  Processed
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Review Action Modal -->
    <div
      v-if="actionModalOpen && targetPayment"
      class="fixed inset-0 z-99999 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs"
    >
      <div class="rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto custom-scrollbar p-4 sm:p-5 shadow-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <h3 class="text-theme-sm font-bold text-gray-800 dark:text-white/90 mb-0.5">
          {{ actionType === 'approve' ? 'Approve Payment Submission' : 'Reject Payment Submission' }}
        </h3>
        <p class="text-[11px] text-gray-500 dark:text-gray-400 mb-3">
          Flat {{ targetPayment.flatNumber }} &bull; {{ targetPayment.residentName }} &bull; ₹{{ targetPayment.amount }} ({{ targetPayment.month }})
        </p>

        <div v-if="targetPayment.isHandedOver" class="mb-3 p-2.5 bg-amber-50 dark:bg-amber-500/10 rounded-lg text-theme-xs text-amber-800 dark:text-amber-300">
          <strong>Handover Note:</strong> Received in person by <strong>{{ targetPayment.recipientName }}</strong>. Confirm before approval.
        </div>

        <div class="space-y-2">
          <div>
            <label class="block text-[11px] font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Admin Remarks / Bank Reference
            </label>
            <textarea
              v-model="actionRemarks"
              rows="2"
              placeholder="e.g. Verified in society bank statement."
              class="w-full text-theme-xs rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-2 text-gray-800 dark:text-white outline-none"
            ></textarea>
          </div>
        </div>

        <div class="flex items-center justify-end gap-2 mt-4 pt-2.5 border-t border-gray-100 dark:border-gray-800">
          <button
            @click="actionModalOpen = false"
            class="px-3 py-1.5 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 rounded-lg text-theme-xs font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
          >
            Cancel
          </button>
          <button
            @click="confirmReviewAction"
            :class="[
              'px-4 py-1.5 text-white rounded-lg text-theme-xs font-semibold shadow-2xs cursor-pointer',
              actionType === 'approve' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'
            ]"
          >
            Confirm {{ actionType === 'approve' ? 'Approval' : 'Rejection' }}
          </button>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import SocietyRoleSwitcher from '@/components/society/SocietyRoleSwitcher.vue'
import { useSocietyStore, type PaymentSubmission } from '@/composables/useSocietyStore'

const { payments, reviewPayment } = useSocietyStore()

const statusFilter = ref<'Pending Approval' | 'Approved' | 'all'>('Pending Approval')
const modeFilter = ref<string>('all')
const searchQuery = ref('')

const pendingCount = computed(() => payments.value.filter(p => p.status === 'Pending Approval').length)
const pendingSum = computed(() => payments.value.filter(p => p.status === 'Pending Approval').reduce((acc, p) => acc + p.amount, 0))
const approvedCount = computed(() => payments.value.filter(p => p.status === 'Approved').length)

const filteredPayments = computed(() => {
  return payments.value.filter(p => {
    const matchStatus = statusFilter.value === 'all' || p.status === statusFilter.value
    if (!matchStatus) return false

    const matchMode = modeFilter.value === 'all' || p.paymentMode === modeFilter.value
    if (!matchMode) return false

    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      return (
        p.flatNumber.toLowerCase().includes(q) ||
        p.residentName.toLowerCase().includes(q) ||
        p.transactionRef.toLowerCase().includes(q) ||
        (p.recipientName && p.recipientName.toLowerCase().includes(q))
      )
    }
    return true
  })
})

const actionModalOpen = ref(false)
const targetPayment = ref<PaymentSubmission | null>(null)
const actionType = ref<'approve' | 'reject'>('approve')
const actionRemarks = ref('')

function openActionModal(payment: PaymentSubmission, type: 'approve' | 'reject') {
  targetPayment.value = payment
  actionType.value = type
  actionRemarks.value = type === 'approve' ? 'Verified in society bank ledger.' : 'Invalid transaction reference.'
  actionModalOpen.value = true
}

function confirmReviewAction() {
  if (!targetPayment.value) return
  reviewPayment(targetPayment.value.id, actionType.value, actionRemarks.value, 'Society Secretary')
  actionModalOpen.value = false
  targetPayment.value = null
}
</script>
