<template>
  <el-menu default-active="0" router class="sidebar-menu">
    <el-menu-item index="0" class="" route="/">
      Home
    </el-menu-item>
    <el-menu-item index="1" route="/favorites">
      Favorites
    </el-menu-item>
    <el-menu-item index="2" route="/songs">
      Songs
    </el-menu-item>
  </el-menu>
</template>

<script setup lang="ts">

</script>

<style scoped lang="scss">
.sidebar-menu {
  --el-menu-item-height: 32px;
}

</style>
