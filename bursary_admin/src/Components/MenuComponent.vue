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
         <v-list-item prepend-icon ="mdi-logout" title = "Logout" @click="logout" class="text-subtitle-2" value = "Logout"  active-class="bg-primary"></v-list-item>
        </v-list>
      </v-navigation-drawer>
      <v-main style="height:100vh;"></v-main>
    </v-layout>
  </v-card>
</template>
<script setup>
import { AuthStore } from '@/stores/authStore';
const authstore = AuthStore()
function logout(){
  authstore.logout()
}
</script>