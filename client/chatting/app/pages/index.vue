<template>
  <div class="w-full h-screen flex items-center justify-center bg-linear-to-r from-gray-200 to-gray-500 bg-gray-600">
    <div class="w-125 p-8 rounded-xl shadow-4xl bg-white text-center">
      <h2 class="text-2xl font-bold text-slate-700 mb-6 italic tracking-wide">
        WELCOME TO CHATTING WEB APP
      </h2>
      <img 
        src="/assets/images/chat_photo3.png" 
        alt="Boy and Girl are chatting" 
        class="mx-auto mb-6 rounded-lg shadow-md filter transition"
      />
      <NuxtLink 
        to="/login" 
        class="inline-block px-6 py-3 bg-linear-to-r from-blue-100 to-purple-300 text-gray-500 font-bold rounded shadow-md hover:scale-105 hover:shadow-lg transition"
      >
        FOR HAPPY CHATTING GO TO <span class="underline text-blue-500">LOGIN PAGE</span>
      </NuxtLink>
    </div>
  </div>
</template>
