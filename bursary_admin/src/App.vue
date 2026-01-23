<script setup>
  import { ref,onMounted } from 'vue';
  import MenuComponent from './Components/MenuComponent.vue';
  import { RouterView,useRoute,useRouter } from 'vue-router';
import { Toaster, toast } from 'vue-sonner'
import 'vue-sonner/style.css'
const route = useRoute();
const router = useRouter();
const routeready = ref(false);

onMounted(async() =>{
  await router.isReady();
  routeready.value = true;
}
)

</script>

<template>
  <v-app>
    <v-layout>
      <MenuComponent v-if="routeready && !route.meta.hideNavigation"/>
          <Toaster theme="light" closeButton position ="top-right"/>
         <v-main>
          <RouterView/>
         </v-main>
    </v-layout>
  </v-app>
</template>

<style scoped></style>
