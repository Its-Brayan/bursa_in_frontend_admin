<script setup>
  import MenuComponent from './Components/MenuComponent.vue';
  import { RouterView,useRoute,useRouter } from 'vue-router';

const route = useRoute();

</script>

<template>
  <v-app>
    <v-layout>
      <MenuComponent/>
         <v-main>
          <RouterView/>
         </v-main>
    </v-layout>
  </v-app>
</template>

<style scoped></style>
