<template>
  <div class="animate-fadeIn">
    <div class="flex justify-between items-center my-6">
      <h1 class="font-montserrat font-bold text-3xl text-on-surface">Roles</h1>
      <button @click="openCreate" class="gradient-primary text-white font-semibold font-inter px-5 py-2 rounded-full hover:opacity-90 transition-all duration-200">
        + Nuevo rol
      </button>
    </div>

    <p v-if="error" class="text-error text-sm mb-4">{{ error }}</p>

    <div v-if="loading" class="glass-card rounded-3xl p-8 text-center">
      <p class="text-on-surface-variant font-inter">Cargando roles...</p>
    </div>

    <div v-else class="glass-card rounded-3xl overflow-hidden">
      <table class="w-full text-left">
        <thead>
          <tr class="bg-surface-container-low border-b border-outline-variant/30">
            <th class="font-inter text-label-md text-on-surface-variant px-6 py-5">ID</th>
            <th class="font-inter text-label-md text-on-surface-variant px-6 py-5">Nombre</th>
            <th class="font-inter text-label-md text-on-surface-variant px-6 py-5 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-outline-variant/20">
          <tr v-for="role in roles" :key="role.id" class="hover:bg-white/40 transition-colors">
            <td class="px-6 py-4 font-inter text-on-surface">{{ role.id }}</td>
            <td class="px-6 py-4 font-inter text-on-surface">{{ role.name }}</td>
            <td class="px-6 py-4 text-right space-x-3">
              <button @click="openEdit(role)" class="font-inter text-sm font-semibold text-primary hover:underline">Editar</button>
              <button @click="confirmDelete(role)" class="font-inter text-sm font-semibold text-error hover:underline">Eliminar</button>
            </td>
          </tr>
          <tr v-if="roles.length === 0">
            <td colspan="3" class="px-6 py-8 text-center font-inter text-outline">No hay roles</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="fixed inset-0 bg-on-surface/30 backdrop-blur-sm flex items-center justify-center z-50">
      <div class="glass-card rounded-3xl p-8 w-full max-w-md mx-4 animate-slideUp">
        <h2 class="font-montserrat font-bold text-xl text-on-surface mb-6">{{ editingRole ? 'Editar rol' : 'Nuevo rol' }}</h2>
        <form @submit.prevent="handleSave">
          <div class="space-y-2 mb-5">
            <label class="font-inter text-label-sm text-on-surface-variant block">Nombre</label>
            <input v-model="roleForm.name" type="text" required minlength="3" class="w-full bg-surface-container-low border border-outline-variant/30 rounded-2xl px-4 py-3 font-inter focus:ring-primary focus:border-primary outline-none transition-all" />
          </div>
          <p v-if="modalError" class="text-error text-sm mb-4">{{ modalError }}</p>
          <div class="flex justify-end gap-3">
            <button type="button" @click="showModal = false" class="font-inter px-5 py-2 rounded-full border border-outline-variant text-on-surface hover:bg-surface-dim/30 transition-all duration-200">Cancelar</button>
            <button type="submit" class="gradient-primary text-white font-semibold font-inter px-5 py-2 rounded-full hover:opacity-90 transition-all duration-200">
              {{ editingRole ? 'Guardar' : 'Crear' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="showDeleteConfirm" class="fixed inset-0 bg-on-surface/30 backdrop-blur-sm flex items-center justify-center z-50">
      <div class="glass-card rounded-3xl p-8 w-full max-w-sm mx-4 animate-slideUp">
        <p class="font-inter text-on-surface mb-2">¿Eliminar el rol <strong class="font-semibold">{{ deletingRole?.name }}</strong>?</p>
        <p class="text-on-surface-variant text-sm font-inter mb-6">Esta acción no se puede deshacer.</p>
        <p v-if="error" class="text-error text-sm mb-4">{{ error }}</p>
        <div class="flex justify-end gap-3">
          <button @click="showDeleteConfirm = false" class="font-inter px-5 py-2 rounded-full border border-outline-variant text-on-surface hover:bg-surface-dim/30 transition-all duration-200">Cancelar</button>
          <button @click="handleDelete" class="font-inter px-5 py-2 rounded-full bg-error text-white hover:opacity-90 transition-all duration-200 font-semibold">Eliminar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getRoles, createRole, updateRole, deleteRole } from '../services/rolesService'

const roles = ref<any[]>([])
const loading = ref(true)
const error = ref('')

const showModal = ref(false)
const editingRole = ref<any>(null)
const roleForm = ref({ name: '' })
const modalError = ref('')

const showDeleteConfirm = ref(false)
const deletingRole = ref<any>(null)

async function loadRoles() {
  loading.value = true
  error.value = ''
  try {
    const data = await getRoles()
    roles.value = data.data || []
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al cargar roles'
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editingRole.value = null
  roleForm.value = { name: '' }
  modalError.value = ''
  showModal.value = true
}

function openEdit(role: any) {
  editingRole.value = role
  roleForm.value = { name: role.name }
  modalError.value = ''
  showModal.value = true
}

async function handleSave() {
  modalError.value = ''
  try {
    if (editingRole.value) {
      await updateRole(editingRole.value.id, roleForm.value)
    } else {
      await createRole(roleForm.value)
    }
    showModal.value = false
    await loadRoles()
  } catch (err: any) {
    modalError.value = err.response?.data?.message || 'Error al guardar el rol'
  }
}

function confirmDelete(role: any) {
  deletingRole.value = role
  error.value = ''
  showDeleteConfirm.value = true
}

async function handleDelete() {
  if (!deletingRole.value) return
  error.value = ''
  try {
    await deleteRole(deletingRole.value.id)
    showDeleteConfirm.value = false
    deletingRole.value = null
    await loadRoles()
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al eliminar el rol'
  }
}

onMounted(loadRoles)
</script>
