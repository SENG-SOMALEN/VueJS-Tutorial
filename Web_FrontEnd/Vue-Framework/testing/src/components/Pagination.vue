<script setup>
defineProps({
  currentPage: Number,
  totalPages: Number,
})

defineEmits(['change-page'])
</script>

<template>
  <div
    v-if="totalPages > 1"
    class="flex justify-center items-center gap-2"
  >
    <button
      :disabled="currentPage === 1"
      @click="$emit('change-page', currentPage - 1)"
      class="px-4 py-2 rounded-xl border bg-white disabled:opacity-50"
    >
      Prev
    </button>

    <button
      v-for="page in totalPages"
      :key="page"
      @click="$emit('change-page', page)"
      class="w-10 h-10 rounded-xl border transition"
      :class="
        currentPage === page
          ? 'bg-black text-white'
          : 'bg-white hover:bg-gray-100'
      "
    >
      {{ page }}
    </button>

    <button
      :disabled="currentPage === totalPages"
      @click="$emit('change-page', currentPage + 1)"
      class="px-4 py-2 rounded-xl border bg-white disabled:opacity-50"
    >
      Next
    </button>
  </div>
</template>