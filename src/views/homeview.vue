<script setup>
import { ref, computed } from 'vue'
import { getContacts, saveContacts } from '../utils/storage'
import { RouterLink } from 'vue-router'

const search = ref('')
const contacts = ref(getContacts())

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const phone = ref('')

function addContact() {
  if (!firstName.value || !lastName.value || !email.value) {
    alert('Please fill in all required fields')
    return
  }

  const newContact = {
    id: Date.now(),
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    phone: phone.value || 'N/A'
  }

  contacts.value.push(newContact)
  saveContacts(contacts.value)

  // clear form
  firstName.value = ''
  lastName.value = ''
  email.value = ''
  phone.value = ''
}

const filteredContacts = computed(() => {
  return contacts.value.filter(c =>
    (c.firstName + ' ' + c.lastName)
      .toLowerCase()
      .includes(search.value.toLowerCase())
  )
})
</script>

<template>
  <div class="container">
    <h1>Contact Book</h1>

    <div class="form">
      <input v-model="firstName" placeholder="First Name" />
      <input v-model="lastName" placeholder="Last Name" />
      <input v-model="email" placeholder="Email" />
      <input v-model="phone" placeholder="Phone (optional)" />

      <button @click="addContact">Add Contact</button>
    </div>

    <input
      v-model="search"
      placeholder="Search contacts..."
      class="search"
    />

    <div class="grid">
      <div
        v-for="contact in filteredContacts"
        :key="contact.id"
        class="card"
      >
        <div class="avatar">
          {{ contact.firstName.charAt(0) }}
        </div>

        <div class="info">
          <h2>{{ contact.firstName }} {{ contact.lastName }}</h2>
          <p>{{ contact.email }}</p>
          <p>{{ contact.phone }}</p>
        </div>

        <RouterLink :to="`/contact/${contact.id}`" class="view-btn">
          View
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: auto;
  padding: 20px;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

.form {
  display: grid;
  gap: 10px;
  margin-bottom: 20px;
}

.form input {
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #ccc;
}

.form button {
  padding: 10px;
  border: none;
  background: #4f46e5;
  color: white;
  border-radius: 10px;
  cursor: pointer;
}

.form button:hover {
  background: #3730a3;
}

.search {
  width: 100%;
  padding: 10px;
  margin-bottom: 20px;
  border-radius: 10px;
  border: 1px solid #ccc;
}

.grid {
  display: grid;
  gap: 15px;
}

.card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px;
  border-radius: 15px;
  background: #f9f9f9;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  transition: 0.2s;
}

.card:hover {
  transform: translateY(-3px);
}

.avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: #4f46e5;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.info {
  flex: 1;
  margin-left: 15px;
}

.view-btn {
  text-decoration: none;
  background: #4f46e5;
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
}
</style>