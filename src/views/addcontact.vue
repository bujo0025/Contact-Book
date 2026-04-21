<script setup>
import { ref } from 'vue'
import { getContacts, saveContacts } from '../utils/storage'
import { useRouter } from 'vue-router'

const router = useRouter()

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const phone = ref('')

function addContact() {
  if (!firstName.value || !lastName.value || !email.value) {
    alert('Please fill in all required fields')
    return
  }

  const contacts = getContacts()

  const newContact = {
    id: Date.now(),
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    phone: phone.value || 'N/A'
  }

  contacts.push(newContact)
  saveContacts(contacts)

  router.push(`/contact/${newContact.id}`)
}
</script>

<template>
  <div class="container">
    <div class="card">
      <h2>Add Contact</h2>

      <input v-model="firstName" placeholder="First Name" />
      <input v-model="lastName" placeholder="Last Name" />
      <input v-model="email" placeholder="Email" />
      <input v-model="phone" placeholder="Phone (optional)" />

      <button @click="addContact">Save Contact</button>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 500px;
  margin: auto;
  padding: 20px;
}

.card {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  display: grid;
  gap: 10px;
}

input {
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #ccc;
}

button {
  padding: 10px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}

button:hover {
  background: #3730a3;
}
</style>