<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface User {
  id: number;
  email: string;
}

interface Message {
  id: number;
  sender_id: number;
  content: string;
}

const users = ref<User[]>([])
const messages = ref<Message[]>([])
const content = ref('')
const selectedUser = ref<User | null>(null)
const user = ref<User | null>(null)

// ✅ CLIENT tarafında çalıştır (localStorage fix)
onMounted(async () => {
  const stored = localStorage.getItem('user')

  if (!stored) {
    navigateTo('/login')
    return
  }

  user.value = JSON.parse(stored)

  // kullanıcıları çek
  const res = await fetch('http://localhost:5000/users')
  users.value = await res.json()
})

// 🔹 Mesajları yükle
const loadMessages = async () => {
  if (!selectedUser.value || !user.value) return

  const res = await fetch(
    `http://localhost:5000/messages?user1=${user.value.id}&user2=${selectedUser.value.id}`
  )

  messages.value = await res.json()
}

// 🔹 Mesaj gönder
const sendMessage = async () => {
  if (!selectedUser.value || !user.value) {
    alert('Select a user to chat')
    return
  }

  await fetch('http://localhost:5000/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender_id: user.value.id,
      receiver_id: selectedUser.value.id,
      content: content.value
    })
  })

  content.value = ''
  loadMessages()
}

// 🔥 polling
let interval: any

onMounted(() => {
  interval = setInterval(loadMessages, 2000)
})

onBeforeUnmount(() => {
  clearInterval(interval)
})
</script>

<template>
  <div class="w-full h-screen flex bg-linear-to-r from-gray-100 to-gray-300">

    <!-- SOL PANEL -->
    <div class="w-1/4 border-r bg-white shadow-lg p-4">
      <h2 class="text-xl font-bold text-slate-700 mb-4">NOW! HAPPY CHATTING</h2>

      <h5 class="text-lg font-semibold text-slate-600 mb-2">USERS</h5>

      <div class="space-y-2">
        <div
  v-for="u in users"
  :key="u.id"
  @click="selectedUser = u; loadMessages()"
  :class="[
    'cursor-pointer p-2 rounded-lg transition',
    
    // 🔥 kendi kullanıcı
    u.id === user?.id
      ? 'bg-green-200 font-bold'
    
    // 🔵 seçili kullanıcı
    : selectedUser && selectedUser.id === u.id
      ? 'bg-blue-100'
    
    // ⚪ diğerleri
      : 'bg-gray-100 hover:bg-gray-200'
  ]"
>
  {{ u.email }}

  <!-- 🔥 kendine label -->
  <span v-if="u.id === user?.id" class="text-green-700 text-sm ml-2">
    (You)
  </span>
</div>
      </div>
    </div>

    <!-- SAĞ PANEL -->
    <div class="flex-1 flex flex-col p-6">

      <!-- CHAT VAR -->
      <div v-if="selectedUser && user" class="flex flex-col h-full">

        <h3 class="text-2xl font-bold text-slate-700 mb-4">
          Chat with {{ selectedUser.email }}
        </h3>

        <!-- Mesajlar -->
        <div class="flex-1 overflow-y-auto space-y-3 bg-white rounded-lg shadow-inner p-4">
          <div
            v-for="m in messages"
            :key="m.id"
            :class="m.sender_id === user.id ? 'text-right' : 'text-left'"
          >
            <span
              :class="[
                'inline-block px-3 py-2 rounded-lg shadow-sm',
                m.sender_id === user.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-slate-700'
              ]"
            >
              <b>{{ m.sender_id === user.id ? "You" : "Other" }}:</b>
              {{ m.content }}
            </span>
          </div>
        </div>

        <!-- Input -->
        <div class="mt-4 flex space-x-2">
          <input
            v-model="content"
            placeholder="Type a message..."
            class="flex-1 px-4 py-2 border rounded-lg"
          />
          <button
            @click="sendMessage"
            class="px-6 py-2 bg-blue-500 text-white rounded-lg"
          >
            Send
          </button>
        </div>
      </div>

      <!-- Kullanıcı seçilmemiş -->
      <div v-else class="flex-1 flex items-center justify-center text-gray-500">
        Select a user to start chatting
      </div>

    </div>
  </div>
</template>