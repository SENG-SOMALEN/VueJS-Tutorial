<template>
  <div class="w-full sm:max-w-md">
    <label class="relative block">
      <span class="sr-only">Search products</span>
      <input
        type="search"
        :value="modelValue"
        @input="updateValue($event.target.value)"
        placeholder="Search products..."
        class="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition focus:border-primary focus:bg-white"
      />
      <span class="pointer-events-none absolute inset-y-0 right-4 flex items-center text-slate-400">🔍</span>
    </label>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['update:modelValue'])

const updateValue = (value) => {
  emit('update:modelValue', value)
}
</script>
