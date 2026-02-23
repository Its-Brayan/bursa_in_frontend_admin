<template>
  <v-card>
    <v-layout>
      <v-navigation-drawer
        location="left"
        permanent
      >
        <template v-slot:prepend>
          <v-list-item
            class="bg-primary"
            lines="two"
            subtitle="Logged in"
            title="CUEA Bursary"
          ></v-list-item>
        </template>

        <v-divider></v-divider>

        <v-list density="compact" nav>
          <v-list-item prepend-icon="mdi-home-city" class="text-subtitle-2" title="Home" value="home" to = "/dashboard" active-class="bg-primary"></v-list-item>
          <v-list-item prepend-icon="mdi-school-outline" class = "text-subtitle-2" title="Bursaries" value="account" to = "/bursaries" active-class="bg-primary"></v-list-item>
          <v-list-item prepend-icon="mdi-account-group-outline" class="text-subtitle-2" title="Applications" value="Applicants" to ="/applications" active-class="bg-primary"></v-list-item>
         <v-list-item prepend-icon ="mdi-cash" title="Payments" class = "text-subtitle-2" value ="Payments" to = "/payments" active-class="bg-primary"></v-list-item>
         <v-divider></v-divider>
         <v-list-item prepend-icon ="mdi-logout" title = "Logout" @click="dialog = true" class="text-subtitle-2" value = "Logout"  active-class="bg-primary"></v-list-item>
        </v-list>
      </v-navigation-drawer>
      <v-main style="height:100vh;"></v-main>
    </v-layout>
  </v-card>
 <v-dialog v-model="dialog" width="500">
  <v-card class="pa-4">
    <v-card-title class="d-flex justify-center align-center position-relative">
     
      <span class="font-weight-bold">Confirm Logout</span>
    
      <span>
      <v-icon size="medium"  class="position-absolute right-0 mr-1 mt-n2 cursor-pointer" @click="dialog = false">mdi-close</v-icon>
   </span>
    </v-card-title>
  
    <v-card-text class="text-center">
       <p class="text-h4"><v-icon size="x-large">mdi-logout</v-icon></p>
      <p class="pa-3 font-weight-medium">Are you sure you want to logout?</p>
    </v-card-text>
    <v-card-actions>
      <v-btn color="primary" variant="outlined" block prepend-icon="mdi-logout" @click="logout">Logout</v-btn>
    </v-card-actions>
  </v-card>
 </v-dialog>
</template>
<script setup>
import {ref} from 'vue';
import { AuthStore } from '@/stores/authStore';
const dialog = ref(false)
const authstore = AuthStore()
function logout(){
  dialog.value = true
  authstore.logout()
}
</script>