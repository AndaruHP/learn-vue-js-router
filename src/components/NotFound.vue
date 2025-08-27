<script setup lang="ts">
  import {useRoute} from "vue-router";

  const route = useRoute()
</script>

<template>
  <h1>Not Found: {{ route.path }}</h1>
  <p>Sorry, the path that you are looking for not exist</p>
</template>

<style scoped>

</style>
