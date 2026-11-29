<template>
  <aside
    :class="[
      'fixed top-14 sm:top-16 lg:top-0 mt-0 flex flex-col px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-[calc(100dvh-3.5rem)] sm:h-[calc(100dvh-4rem)] lg:h-screen transition-all duration-300 ease-in-out z-99999 border-r border-gray-200 shadow-xl lg:shadow-none',
      {
        'lg:w-[290px]': isExpanded || isMobileOpen || isHovered,
        'lg:w-[90px]': !isExpanded && !isHovered,
        'translate-x-0 w-[290px]': isMobileOpen,
        '-translate-x-full': !isMobileOpen,
        'lg:translate-x-0': true,
      },
    ]"
    @mouseenter="!isExpanded && (isHovered = true)"
    @mouseleave="isHovered = false"
  >
    <div
      :class="[
        'py-4 hidden lg:flex flex-col justify-center items-center w-full border-b border-gray-100 dark:border-gray-800/80 mb-3',
      ]"
    >
      <router-link
        to="/society-admin"
        @click="closeMobileSidebar"
        class="flex items-center justify-center w-full px-3 py-1"
      >
        <img
          src="/images/orchid-logo.png"
          alt="Orchid Residency"
          class="h-14 sm:h-16 w-auto max-w-[210px] object-contain drop-shadow-sm transition-all duration-300"
        />
      </router-link>
    </div>
    <div
      class="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar pt-3 lg:pt-0"
    >
      <nav class="mb-6">
        <div class="flex flex-col gap-6">
          <div v-for="(menuGroup, groupIndex) in menuGroups" :key="groupIndex">
            <h2
              :class="[
                'mb-2.5 px-3 text-[11px] font-semibold tracking-wider uppercase flex leading-[20px] text-gray-400 dark:text-gray-500',
                !isExpanded && !isHovered
                  ? 'lg:justify-center'
                  : 'justify-start',
              ]"
            >
              <template v-if="isExpanded || isHovered || isMobileOpen">
                {{ menuGroup.title }}
              </template>
              <HorizontalDots v-else />
            </h2>
            <ul class="flex flex-col gap-1.5">
              <li v-for="(item, index) in menuGroup.items" :key="item.name">
                <button
                  v-if="item.subItems"
                  @click="handleMenuClick(groupIndex, index, item)"
                  :class="[
                    'menu-item group w-full transition-all duration-150',
                    isParentActive(item)
                      ? 'menu-item-active'
                      : isSubmenuOpen(groupIndex, index)
                      ? 'menu-item-expanded'
                      : 'menu-item-inactive',
                    !isExpanded && !isHovered
                      ? 'lg:justify-center'
                      : 'lg:justify-start',
                  ]"
                >
                  <span
                    :class="[
                      isParentActive(item)
                        ? 'menu-item-icon-active'
                        : isSubmenuOpen(groupIndex, index)
                        ? 'text-gray-800 dark:text-gray-200'
                        : 'menu-item-icon-inactive',
                      'shrink-0 flex items-center justify-center ml-0.5',
                    ]"
                  >
                    <component :is="item.icon" />
                  </span>
                  <span
                    v-if="isExpanded || isHovered || isMobileOpen"
                    class="menu-item-text truncate"
                    >{{ item.name }}</span
                  >
                  <ChevronDownIcon
                    v-if="isExpanded || isHovered || isMobileOpen"
                    :class="[
                      'ml-auto w-4 h-4 transition-transform duration-200 shrink-0',
                      {
                        'rotate-180': isSubmenuOpen(groupIndex, index),
                        'text-brand-500 dark:text-brand-400': isParentActive(item),
                        'text-gray-400 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300': !isParentActive(item),
                      },
                    ]"
                  />
                </button>
                <router-link
                  v-else-if="item.path"
                  :to="item.path"
                  @click="closeMobileSidebar"
                  :class="[
                    'menu-item group transition-all duration-150',
                    {
                      'menu-item-active': isActive(item.path),
                      'menu-item-inactive': !isActive(item.path),
                    },
                  ]"
                >
                  <span
                    :class="[
                      isActive(item.path)
                        ? 'menu-item-icon-active'
                        : 'menu-item-icon-inactive',
                      'shrink-0 flex items-center justify-center ml-0.5',
                    ]"
                  >
                    <component :is="item.icon" />
                  </span>
                  <span
                    v-if="isExpanded || isHovered || isMobileOpen"
                    class="menu-item-text truncate"
                    >{{ item.name }}</span
                  >
                </router-link>
                <transition
                  @enter="startTransition"
                  @after-enter="endTransition"
                  @before-leave="startTransition"
                  @after-leave="endTransition"
                >
                  <div
                    v-show="
                      isSubmenuOpen(groupIndex, index) &&
                      (isExpanded || isHovered || isMobileOpen)
                    "
                    class="overflow-hidden"
                  >
                    <ul class="relative mt-1 ml-5 pl-3.5 space-y-1 border-l-2 border-gray-100 dark:border-gray-800/80">
                      <li v-for="subItem in item.subItems" :key="subItem.name">
                        <router-link
                          :to="subItem.path"
                          @click="closeMobileSidebar"
                          :class="[
                            'menu-dropdown-item group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-medium transition-all duration-150',
                            isActive(subItem.path)
                              ? 'menu-dropdown-item-active'
                              : 'menu-dropdown-item-inactive',
                          ]"
                        >
                          <span class="flex items-center gap-2.5 truncate">
                            <!-- Proper Vector SVG Icon for Submenus (Like Main Menus) -->
                            <component
                              v-if="subItem.icon"
                              :is="subItem.icon"
                              class="w-4 h-4 shrink-0 transition-colors ml-0.5"
                              :class="isActive(subItem.path) ? 'text-brand-500 dark:text-brand-400' : 'text-gray-400 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300'"
                            />
                            <span
                              v-else
                              :class="[
                                'h-1.5 w-1.5 rounded-full transition-all duration-200 shrink-0',
                                isActive(subItem.path)
                                  ? 'bg-brand-500 scale-125'
                                  : 'bg-gray-300 group-hover:bg-gray-400 dark:bg-gray-600 dark:group-hover:bg-gray-400'
                              ]"
                            />
                            <span class="truncate">{{ subItem.name }}</span>
                          </span>
                          <span class="flex items-center gap-1 ml-auto shrink-0">
                            <span
                              v-if="subItem.new"
                              :class="[
                                'menu-dropdown-badge',
                                {
                                  'menu-dropdown-badge-active': isActive(
                                    subItem.path
                                  ),
                                  'menu-dropdown-badge-inactive': !isActive(
                                    subItem.path
                                  ),
                                },
                              ]"
                            >
                              new
                            </span>
                            <span
                              v-if="subItem.pro"
                              :class="[
                                'menu-dropdown-badge',
                                {
                                  'menu-dropdown-badge-active': isActive(
                                    subItem.path
                                  ),
                                  'menu-dropdown-badge-inactive': !isActive(
                                    subItem.path
                                  ),
                                },
                              ]"
                            >
                              pro
                            </span>
                          </span>
                        </router-link>
                      </li>
                    </ul>
                  </div>
                </transition>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <SidebarWidget v-if="isExpanded || isHovered || isMobileOpen" />
    </div>
  </aside>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

import {
  GridIcon,
  CalenderIcon,
  UserCircleIcon,
  ChatIcon,
  MailIcon,
  DocsIcon,
  PieChartIcon,
  ChevronDownIcon,
  HorizontalDots,
  PageIcon,
  TableIcon,
  ListIcon,
  PlugInIcon,
  SettingsIcon,
  TaskIcon,
  BoxIcon,
  ErrorHexaIcon,
  BarChartIcon,
  CheckIcon,
  UserGroupIcon,
} from "../../icons";
import {
  Pill,
  FlaskConical,
  Bandage,
  Sparkles,
  HeartPulse,
  Activity,
  Wheat,
  Droplet,
  Milk,
  Cookie,
  Coffee,
  Sparkle,
  Smartphone,
  Headphones,
  Cable,
  Shield,
  Layers,
  Watch,
  Building2,
  Building,
  Home,
  Sliders,
  CheckCircle2,
  FileSpreadsheet,
  ScanBarcode,
} from "lucide-vue-next";
import SidebarWidget from "./SidebarWidget.vue";
import BoxCubeIcon from "@/icons/BoxCubeIcon.vue";
import { useSidebar } from "@/composables/useSidebar";
import { useShopStore } from "@/composables/useShopStore";
import { useAuthStore } from "@/composables/useAuthStore";

const route = useRoute();
const router = useRouter();

const { isExpanded, isMobileOpen, isHovered, openSubmenu, closeMobileSidebar } = useSidebar();
const { currentShopSections, currentShopMeta } = useShopStore();
const { currentUser, isResident, isAdmin } = useAuthStore();

const sectionIconMap = {
  // Medical Shop / Pharmacy
  'tablets-capsules': Pill,
  'syrups-suspensions': FlaskConical,
  'first-aid-surgical': Bandage,
  'personal-care-hygiene': Sparkles,
  'baby-mother-care': HeartPulse,
  'medical-devices-wellness': Activity,

  // Supermarket
  'grains-pulses': Wheat,
  'oils-ghee': Droplet,
  'dairy-bakery': Milk,
  'snacks-biscuits': Cookie,
  'beverages': Coffee,
  'household-care': Sparkle,

  // Mobile Shop
  'smartphones': Smartphone,
  'audio-earbuds': Headphones,
  'chargers-cables': Cable,
  'cases-covers': Shield,
  'screen-protectors': Layers,
  'power-banks-wearables': Watch,
};

function getSectionIcon(slug) {
  return sectionIconMap[slug] || BoxIcon;
}

function isActive(path) {
  if (!path || !route.path) return false;
  const currentPath = route.path.split('#')[0].split('?')[0];
  const targetPath = path.split('#')[0].split('?')[0];
  return currentPath === targetPath;
}

function isParentActive(item) {
  if (!item) return false;
  if (item.path && isActive(item.path)) return true;
  if (item.path && item.path !== '/' && (route.path === item.path || route.path.startsWith(item.path + '/'))) return true;
  if (item.subItems && Array.isArray(item.subItems)) {
    return item.subItems.some((subItem) => isActive(subItem.path));
  }
  return false;
}

const menuGroups = computed(() => {
  if (isResident.value) {
    return [
      {
        title: "MY RESIDENT PORTAL",
        items: [
          {
            icon: Home,
            name: `My Flat (${currentUser.value?.flatNumber || '102'})`,
            path: "/society-resident",
          },
        ],
      },
      {
        title: "COMMUNITY & UTILITIES",
        items: [
          {
            icon: CalenderIcon,
            name: "Society Calendar",
            path: "/calendar",
          },
          {
            icon: UserCircleIcon,
            name: "My Profile",
            path: "/profile",
          },
        ],
      },
    ];
  }

  // Admin Navigation: Full access to all 7 floors and administration tools
  return [
    {
      title: "SOCIETY MANAGEMENT",
      items: [
        {
          icon: Building2,
          name: "Admin Dashboard (7 Floors)",
          path: "/society-admin",
        },
        {
          icon: Sliders,
          name: "Maintenance Configuration",
          path: "/society-config",
        },
        {
          icon: CheckCircle2,
          name: "Payment Approvals",
          path: "/society-approvals",
        },
        {
          icon: FileSpreadsheet,
          name: "Reports & Analytics",
          path: "/society-reports",
        },
        {
          icon: Home,
          name: "Resident View (Preview)",
          path: "/society-resident",
        },
      ],
    },
    {
      title: "COMMUNITY & UTILITIES",
      items: [
        {
          icon: CalenderIcon,
          name: "Society Calendar",
          path: "/calendar",
        },
        {
          icon: UserCircleIcon,
          name: "User Profile",
          path: "/profile",
        },
      ],
    },
  ];
});

const toggleSubmenu = (groupIndex, itemIndex) => {
  const key = `${groupIndex}-${itemIndex}`;
  if (isSubmenuOpen(groupIndex, itemIndex)) {
    openSubmenu.value = `closed-${key}`;
  } else {
    openSubmenu.value = key;
  }
};

const handleMenuClick = (groupIndex, itemIndex, item) => {
  const key = `${groupIndex}-${itemIndex}`;
  if (item.path) {
    if (route.path !== item.path) {
      router.push(item.path);
      openSubmenu.value = key;
    } else {
      toggleSubmenu(groupIndex, itemIndex);
    }
    closeMobileSidebar();
  } else {
    toggleSubmenu(groupIndex, itemIndex);
  }
};

// Auto-close sidebar on mobile whenever the route changes
watch(
  () => route.fullPath,
  () => {
    closeMobileSidebar();
  }
);

const isAnySubmenuRouteActive = computed(() => {
  return (menuGroups.value || []).some((group) =>
    (group.items || []).some(
      (item) =>
        item.subItems && item.subItems.some((subItem) => isActive(subItem.path))
    )
  );
});

const isSubmenuOpen = (groupIndex, itemIndex) => {
  const key = `${groupIndex}-${itemIndex}`;
  const item = menuGroups.value?.[groupIndex]?.items?.[itemIndex];
  if (!item) {
    return false;
  }
  if (openSubmenu.value === `closed-${key}`) {
    return false;
  }
  if (openSubmenu.value === key) {
    return true;
  }
  return isParentActive(item);
};

const startTransition = (el) => {
  el.style.height = "auto";
  const height = el.scrollHeight;
  el.style.height = "0px";
  el.offsetHeight; // force reflow
  el.style.height = height + "px";
};

const endTransition = (el) => {
  el.style.height = "";
};
</script>
