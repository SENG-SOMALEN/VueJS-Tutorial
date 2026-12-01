<template>
  <div class="p-6">
    <!-- ករណីរកឃើញ User -->
    <div v-if="user">
       <div class="rounded-full bg-amber-100 w-24 h-24 flex items-center justify-center text-2xl mb-4">
          {{ user.name.charAt(0).toUpperCase() }}
       </div>
       <h1 class="text-xl font-bold">{{ user.name }}</h1>
       <p>ID: {{ user.id }}</p>
       <p>Email: {{ user.email }}</p>
    </div>

    <!-- ករណីរកមិនឃើញ (ការពារ Error ដូចក្នុងរូប image_ff8a98.png) -->
    <div v-else class="text-red-500 border border-red-200 p-4 rounded bg-red-50">
       <p>⚠️ រកមិនឃើញទិន្នន័យសម្រាប់ ID: <strong>{{ $route.params.id }}</strong></p>
       <p class="text-sm text-gray-600 mt-2">
         មធ្យោបាយដោះស្រាយ៖ សូមសាកល្បងប្តូរ URL ទៅជា 
         <code class="bg-gray-200 px-1">/user/1</code> ឬ 
         <code class="bg-gray-200 px-1">/user/2</code>
       </p>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import users from '../components/data'

const route = useRoute()

const userId = parseInt(route.params.id)

// ស្វែងរក user
const user = users.find((u) => u.id === userId)
</script>