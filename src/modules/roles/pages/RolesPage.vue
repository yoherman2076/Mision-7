<template>
  <div class="max-w-3xl mx-auto mt-10">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Roles</h1>
      <button @click="openCreate" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        + Nuevo rol
      </button>
    </div>

    <p v-if="error" class="text-red-600 text-sm mb-4">{{ error }}</p>

    <div v-if="loading" class="text-gray-500">Cargando roles...</div>

    <table v-else class="w-full border-collapse border">
      <thead>
        <tr class="bg-gray-100">
          <th class="border px-4 py-2 text-left">ID</th>
          <th class="border px-4 py-2 text-left">Nombre</th>
          <th class="border px-4 py-2 text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="role in roles" :key="role.id">
          <td class="border px-4 py-2">{{ role.id }}</td>
          <td class="border px-4 py-2">{{ role.name }}</td>
          <td class="border px-4 py-2 text-center space-x-2">
            <button @click="openEdit(role)" class="text-blue-600 hover:underline text-sm">Editar</button>
            <button @click="confirmDelete(role)" class="text-red-600 hover:underline text-sm">Eliminar</button>
          </td>
        </tr>
        <tr v-if="roles.length === 0">
          <td colspan="3" class="border px-4 py-2 text-center text-gray-400">No hay roles</td>
        </tr>
      </tbody>
    </table>

    <!-- Modal Create/Edit -->
    <div v-if="showModal" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 class="text-xl font-bold mb-4">{{ editingRole ? 'Editar rol' : 'Nuevo rol' }}</h2>
        <form @submit.prevent="handleSave">
          <div class="mb-4">
            <label class="block text-sm font-medium mb-1">Nombre</label>
            <input v-model="roleForm.name" type="text" required minlength="3" class="w-full border rounded px-3 py-2" />
          </div>
          <p v-if="modalError" class="text-red-600 text-sm mb-4">{{ modalError }}</p>
          <div class="flex justify-end space-x-3">
            <button type="button" @click="showModal = false" class="px-4 py-2 border rounded hover:bg-gray-100">Cancelar</button>
            <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              {{ editingRole ? 'Guardar' : 'Crear' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Delete confirmation -->
    <div v-if="showDeleteConfirm" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 w-full max-w-sm">
        <p class="mb-4">¿Eliminar el rol <strong>{{ deletingRole?.name }}</strong>?</p>
        <p v-if="error" class="text-red-600 text-sm mb-4">{{ error }}</p>
        <div class="flex justify-end space-x-3">
          <button @click="showDeleteConfirm = false" class="px-4 py-2 border rounded hover:bg-gray-100">Cancelar</button>
          <button @click="handleDelete" class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Eliminar</button>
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

// Modal state
const showModal = ref(false)
const editingRole = ref<any>(null)
const roleForm = ref({ name: '' })
const modalError = ref('')

// Delete state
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
