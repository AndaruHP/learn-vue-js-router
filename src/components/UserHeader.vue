<script setup lang="ts">

</script>

<template>
  <div>
    <ul>
      <li><RouterLink :to="{name: 'user-profile'}">Profile</RouterLink></li>
      <li><RouterLink :to="{name: 'user-order'}">Order</RouterLink></li>
      <li><RouterLink :to="{name: 'user-wishlist'}">Wishlist</RouterLink></li>
    </ul>
  </div>
</template>

<style scoped>
  .router-link-exact-active {
    color: brown;
    font-weight: bold;
  }
</style>
