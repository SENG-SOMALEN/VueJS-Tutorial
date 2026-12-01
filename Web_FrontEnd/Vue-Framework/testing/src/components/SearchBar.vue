<script setup>
defineProps({
  modelValue: String,
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="w-full lg:max-w-xl">
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      type="text"
      placeholder="Search products..."
      class="w-full border rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-black shadow-sm"
    />
  </div>
</template>