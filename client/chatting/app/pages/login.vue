<template>
  <div class="w-full h-screen flex items-start justify-center bg-linear-to-r from-gray-100 to-gray-300 pt-20">
    <div class="w-100 p-10 rounded-2xl shadow-2xl bg-white text-center">
      <!-- Üstte dekoratif resim -->
      <img 
        src="/assets/images/chat_photo.png" 
        alt="Boy and Girl are chatting" 
        class="mx-auto mb-6 w-64 h-32 object-cover rounded shadow-md"
      />

      <!-- Başlık -->
      <h2 class="text-2xl font-bold text-slate-700 mb-8 tracking-wide italic">
        LOGIN FOR HAPPY CHATTING
      </h2>

      <!-- Input alanları -->
      <div class="space-y-4">
        <input 
          type="email" 
          v-model="email" 
          placeholder="Email" 
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
        />
        <input 
          type="password" 
          v-model="password" 
          placeholder="Password" 
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
        />
      </div>

      <!-- Login butonu -->
      <button 
        @click="login" 
        class="mt-6 w-full py-3 bg-linear-to-r from-blue-500 to-purple-600 text-white font-bold rounded-full shadow-md hover:scale-105 hover:shadow-lg transition"
      >
        Login
      </button>

      <!-- Alt bilgi -->
      <p class="mt-4 text-sm text-gray-500">
        Not registered yet? <NuxtLink to="/register" class="text-blue-600 hover:underline font-bold">Sign up here</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const email = ref('');
const password = ref('');

const login = async () => {
  const res = await fetch('http://localhost:5000/login', {
    method: 'POST',
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({email: email.value, password: password.value})
  });
  const data = await res.json();
  if(!data){
    alert('Email or Password is error');
    return;
  }
  localStorage.setItem('user', JSON.stringify(data));
  navigateTo('/chat');
}
</script>
