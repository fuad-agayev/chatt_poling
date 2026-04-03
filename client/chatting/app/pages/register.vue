<script setup lang="ts">
    const email = ref('');
    const password = ref('');

    const signup = async () => {
      const res = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email:email.value, password: password.value})
      })
        const data = await res.json();
        if(!data){
            alert('Registration failed')
            return;
        }
        alert('Registration successfull you can login if you want to chat')
        navigateTo('/login')
    }
</script>
<template>
  <div class="w-full h-screen flex items-center justify-center bg-linear-to-r from-gray-100 to-gray-300">
    <div class="w-100 p-10 rounded-2xl shadow-2xl bg-white text-center">
      <!-- Başlık -->
      <h2 class="text-3xl font-bold text-slate-700 mb-8 tracking-wide italic">
        REGISTER
      </h2>

      <!-- Input alanları -->
      <div class="space-y-4">
        <input 
          type="email" 
          v-model="email" 
          placeholder="Email" 
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm"
        />
        <input 
          type="password" 
          v-model="password" 
          placeholder="Password" 
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm"
        />
      </div>

      <!-- Sign Up butonu -->
      <button 
        @click="signup" 
        class="mt-6 w-full py-3 bg-linear-to-r from-green-500 to-teal-600 text-white font-bold rounded-full shadow-md hover:scale-105 hover:shadow-lg transition"
      >
        SIGN UP
      </button>

      <!-- Alt bilgi -->
      <p class="mt-6 text-sm text-gray-500">
        Already have an account? 
        <NuxtLink to="/login" class="text-blue-600 hover:underline font-semibold">
          LOGIN HERE
        </NuxtLink>
      </p>
    </div>
  </div>
</template>
