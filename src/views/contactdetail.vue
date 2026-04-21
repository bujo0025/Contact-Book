<script setup>
import { useRoute, useRouter } from 'vue-router'
import { getContacts, saveContacts } from '../utils/storage'

const route = useRoute()
const router = useRouter()

const contacts = getContacts()
const contact = contacts.find(c => c.id == route.params.id)

function deleteContact() {
  const updated = contacts.filter(c => c.id != contact.id)
  saveContacts(updated)
  router.push('/')
}
</script>

<template>
  <div class="overlay" v-if="contact">
    <div class="card">
      <div class="avatar">
        {{ contact.firstName.charAt(0) }}
      </div>

      <h2>{{ contact.firstName }} {{ contact.lastName }}</h2>

      <p><strong>Email:</strong> {{ contact.email }}</p>
      <p v-if="contact.phone"><strong>Phone:</strong> {{ contact.phone }}</p>

      <div class="actions">
        <RouterLink :to="`/edit/${contact.id}`">
          <button class="edit">Edit</button>
        </RouterLink>

        <button class="delete" @click="deleteContact">
          Delete
        </button>

        <button class="close" @click="router.push('/')">
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.4);

  display: flex;
  align-items: center;
  justify-content: center;
}

.card {
  background: white;
  padding: 25px;
  border-radius: 20px;
  width: 320px;
  text-align: center;

  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  animation: pop 0.2s ease;
}

@keyframes pop {
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #4f46e5;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 10px;
}

.actions {
  margin-top: 15px;
  display: flex;
  gap: 8px;
}

button {
  flex: 1;
  padding: 8px;
  border: none;
  border-radius: 8px;
}

.edit { background: #4f46e5; color: white; }
.delete { background: #dc2626; color: white; }
.close { background: #e5e7eb; }
</style>