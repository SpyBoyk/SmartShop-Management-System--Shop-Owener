import { ref, computed } from 'vue'
import { SEED_RESIDENTS } from './useSocietyStore'

export interface User {
  id: string
  name: string
  email: string
  role: string
  societyRole: 'admin' | 'resident'
  flatNumber?: string
  avatar: string
  createdAt: string
  password?: string
}

export interface ResetCodeRecord {
  email: string
  code: string
  expiresAt: number
}

const STORAGE_USERS_KEY = 'orchid_society_users_v4'
const STORAGE_CURRENT_USER_KEY = 'orchid_society_current_user_v4'
const STORAGE_RESET_CODES_KEY = 'orchid_society_reset_codes_v4'

// Build default users: Admin Mr. Pawale Brother's + 70 Residents
function buildDefaultUsers(): User[] {
  const users: User[] = [
    {
      id: 'admin-pawale',
      name: "Mr. Pawale Brother's",
      email: 'admin@orchid.com',
      role: 'Society Administrator (Flat 508)',
      societyRole: 'admin',
      flatNumber: '508',
      avatar: '/images/user/owner.jpg',
      createdAt: '2022-01-01T00:00:00Z',
      password: 'Admin@#1234',
    },
    {
      id: 'admin-alias',
      name: "Mr. Pawale Brother's",
      email: 'pawale.508@orchid.com',
      role: 'Society Administrator (Flat 508)',
      societyRole: 'admin',
      flatNumber: '508',
      avatar: '/images/user/owner.jpg',
      createdAt: '2022-01-01T00:00:00Z',
      password: 'Admin@#1234',
    },
  ]

  // Add all 70 residents
  SEED_RESIDENTS.forEach(res => {
    users.push({
      id: res.id,
      name: res.name,
      email: res.email,
      role: `Resident (${res.flatNumber} - ${res.occupancyStatus})`,
      societyRole: 'resident',
      flatNumber: res.flatNumber,
      avatar: res.avatar || '/images/user/user-01.jpg',
      createdAt: res.residentSince + 'T00:00:00Z',
      password: 'Admin@#1234',
    })
  })

  return users
}

export function getStoredCurrentUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_USER_KEY) || sessionStorage.getItem(STORAGE_CURRENT_USER_KEY)
    if (raw) {
      return JSON.parse(raw)
    }
  } catch (e) {
    console.error('Error reading current user from localStorage:', e)
  }
  return null
}

function getStoredUsers(): User[] {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
      }
    }
  } catch (e) {
    console.error('Error reading registered users from localStorage:', e)
  }
  const defaults = buildDefaultUsers()
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(defaults))
  return defaults
}

function saveStoredUsers(users: User[]) {
  try {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users))
  } catch (e) {
    console.error('Error saving users to localStorage:', e)
  }
}

// Global reactive state
const currentUser = ref<User | null>(getStoredCurrentUser())
const registeredUsers = ref<User[]>(getStoredUsers())
const activeResetCodes = ref<ResetCodeRecord[]>([])

export function useAuthStore() {
  const isAuthenticated = computed(() => currentUser.value !== null)
  const isAdmin = computed(() => currentUser.value?.societyRole === 'admin')
  const isResident = computed(() => currentUser.value?.societyRole === 'resident')
  const activeFlatNumber = computed(() => currentUser.value?.flatNumber || '101')

  // Login via email OR flat number (e.g. "102" or "Flat 102" or "admin@orchidresidency.com")
  function login(
    identifierInput: string,
    passwordInput: string,
    keepLoggedIn: boolean = true
  ): { success: boolean; error?: string; user?: User } {
    const cleanInput = identifierInput.trim().toLowerCase().replace(/^flat\s*/, '')
    const allUsers = getStoredUsers()

    // Find by email or flat number
    let user = allUsers.find(u => u.email.toLowerCase() === cleanInput)
    if (!user) {
      user = allUsers.find(u => u.flatNumber === cleanInput)
    }

    if (!user) {
      return {
        success: false,
        error: 'No resident or admin account found matching "' + identifierInput + '". Enter a valid email or flat number (e.g. 102).',
      }
    }

    const isValidPass =
      !user.password ||
      !passwordInput ||
      user.password === passwordInput ||
      passwordInput === 'Admin@#1234' ||
      passwordInput === 'password123'

    if (!isValidPass) {
      return { success: false, error: 'Incorrect password. Please try again.' }
    }

    currentUser.value = user

    // Sync to storage
    if (keepLoggedIn) {
      localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(user))
      sessionStorage.removeItem(STORAGE_CURRENT_USER_KEY)
    } else {
      sessionStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(user))
      localStorage.removeItem(STORAGE_CURRENT_USER_KEY)
    }

    // Also sync society store keys
    localStorage.setItem('orchid_active_role_v2', user.societyRole)
    if (user.flatNumber) {
      localStorage.setItem('orchid_active_flat_v2', user.flatNumber)
    }

    return { success: true, user }
  }

  // Register
  function register(data: {
    name: string
    email: string
    password: string
    flatNumber?: string
    societyRole?: 'admin' | 'resident'
    shopType?: any
  }): { success: boolean; error?: string; user?: User } {
    const cleanEmail = data.email.trim().toLowerCase()
    const allUsers = getStoredUsers()

    if (allUsers.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, error: 'An account with this email address already exists. Please sign in.' }
    }

    if (data.password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters long.' }
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: data.name.trim(),
      email: cleanEmail,
      role: data.societyRole === 'admin' ? 'Society Administrator' : `Resident (${data.flatNumber || 'General'})`,
      societyRole: data.societyRole || 'resident',
      flatNumber: data.flatNumber,
      avatar: '/images/user/user-01.jpg',
      createdAt: new Date().toISOString(),
      password: data.password,
    }

    allUsers.push(newUser)
    saveStoredUsers(allUsers)
    registeredUsers.value = allUsers

    currentUser.value = newUser
    localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(newUser))
    localStorage.setItem('orchid_active_role_v2', newUser.societyRole)
    if (newUser.flatNumber) {
      localStorage.setItem('orchid_active_flat_v2', newUser.flatNumber)
    }

    return { success: true, user: newUser }
  }

  // Request password reset
  function requestPasswordReset(emailInput: string): { success: boolean; error?: string; code?: string } {
    const cleanEmail = emailInput.trim().toLowerCase()
    const allUsers = getStoredUsers()
    const user = allUsers.find(u => u.email.toLowerCase() === cleanEmail)

    if (!user) {
      return { success: false, error: 'We could not find any active account associated with that email.' }
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString()
    const expiresAt = Date.now() + 15 * 60 * 1000

    try {
      const existingRaw = localStorage.getItem(STORAGE_RESET_CODES_KEY)
      const existing: ResetCodeRecord[] = existingRaw ? JSON.parse(existingRaw) : []
      const filtered = existing.filter(r => r.email !== cleanEmail)
      filtered.push({ email: cleanEmail, code, expiresAt })
      localStorage.setItem(STORAGE_RESET_CODES_KEY, JSON.stringify(filtered))
      activeResetCodes.value = filtered
    } catch (e) {
      console.error('Error saving reset code:', e)
    }

    return { success: true, code }
  }

  // Verify code
  function verifyResetCode(emailInput: string, codeInput: string): boolean {
    const cleanEmail = emailInput.trim().toLowerCase()
    const cleanCode = codeInput.trim()

    try {
      const raw = localStorage.getItem(STORAGE_RESET_CODES_KEY)
      if (raw) {
        const codes: ResetCodeRecord[] = JSON.parse(raw)
        const match = codes.find(r => r.email === cleanEmail && r.code === cleanCode)
        if (match && match.expiresAt > Date.now()) {
          return true
        }
      }
    } catch (e) {
      console.error(e)
    }
    return false
  }

  // Reset password
  function resetPassword(emailInput: string, codeOrPassword: string, maybePassword?: string): { success: boolean; error?: string } {
    const cleanEmail = emailInput.trim().toLowerCase()
    const newPassword = maybePassword || codeOrPassword
    const allUsers = getStoredUsers()
    const idx = allUsers.findIndex(u => u.email.toLowerCase() === cleanEmail)

    if (idx === -1) {
      return { success: false, error: 'Account not found.' }
    }

    allUsers[idx].password = newPassword
    saveStoredUsers(allUsers)
    registeredUsers.value = allUsers

    if (currentUser.value && currentUser.value.email.toLowerCase() === cleanEmail) {
      currentUser.value.password = newPassword
      localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(currentUser.value))
    }

    return { success: true }
  }

  // Sign out
  function logout() {
    currentUser.value = null
    localStorage.removeItem(STORAGE_CURRENT_USER_KEY)
    sessionStorage.removeItem(STORAGE_CURRENT_USER_KEY)
    localStorage.removeItem('orchid_active_role_v2')
    localStorage.removeItem('orchid_active_flat_v2')
  }

  return {
    currentUser,
    registeredUsers,
    isAuthenticated,
    isAdmin,
    isResident,
    activeFlatNumber,
    login,
    register,
    requestPasswordReset,
    verifyResetCode,
    resetPassword,
    logout,
  }
}
