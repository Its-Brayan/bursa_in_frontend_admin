<template>
  <v-card>
    <v-layout>
      <v-navigation-drawer
       class="bg-grey-lighten-4"
        location="left"
        permanent
      >
        <template v-slot:prepend>
          <v-list-item
            lines="two"
            prepend-avatar="https://randomuser.me/api/portraits/women/81.jpg"
            subtitle="Logged in"
            title="Jane Smith"
          ></v-list-item>
        </template>

        <v-divider></v-divider>

        <v-list density="compact" nav>
          <v-list-item prepend-icon="mdi-home-city" class="text-subtitle-2" title="Home" value="home" to = "/dashboard"></v-list-item>
          <v-list-item prepend-icon="mdi-school-outline" class = "text-subtitle-2" title="Bursaries" value="account" to = "/bursaries"></v-list-item>
          <v-list-item prepend-icon="mdi-account-group-outline" class="text-subtitle-2" title="Applications" value="Applicants" to ="/applications"></v-list-item>
         <v-list-item prepend-icon ="mdi-cash" title="Payments" class = "text-subtitle-2" value ="Payments" to = "/payments"></v-list-item>
         <v-divider></v-divider>
         <v-list-item prepend-icon ="mdi-chart-box-outline" title = "Reports" class = "text-subtitle-2" value = "Reports" to="/reports"></v-list-item>
         <v-list-item prepend-icon ="mdi-cog-outline" title = "Settings" class="text-subtitle-2" value = "Settings" to = "/settings"></v-list-item>
        </v-list>
      </v-navigation-drawer>
      <v-main style="height:100vh;"></v-main>
    </v-layout>
  </v-card>
</template>