<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getContacts, saveContacts } from '../utils/storage'

const route = useRoute()
const router = useRouter()

const contacts = getContacts()
const contact = contacts.find(c => c.id == route.params.id)

const firstName = ref(contact.firstName)
const lastName = ref(contact.lastName)
const email = ref(contact.email)
const phone = ref(contact.phone || '')

function saveEdit() {
  contact.firstName = firstName.value
  contact.lastName = lastName.value
  contact.email = email.value
  contact.phone = phone.value

  saveContacts(contacts)
  router.push(`/contact/${contact.id}`)
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h2>Edit Contact</h2>

      <input v-model="firstName" />
      <input v-model="lastName" />
      <input v-model="email" />
      <input v-model="phone" />

      <button @click="saveEdit">Save Changes</button>
    </div>
  </div>
</template>