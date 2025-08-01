<template>
  <div class="flex-1 flex items-center justify-between">
    <div class="title select-none text-4xl font-bold pr-6 cursor-pointer">
      {{ title }}
    </div>
    <Search />
  </div>
</template>

<script setup lang="ts">
  import Search from './Search.vue';

  const title = ref('Tools Box');
</script>

<style scoped lang="scss">
  .title {
    transition: color 0.3s ease;
  }
</style>
