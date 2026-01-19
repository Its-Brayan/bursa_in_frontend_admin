<template>
    <v-container>
     <v-row class="pa-2" justify = "space-between">
      <v-col cols = "6">
        <p class="text-h5 font-weight-bold">Applications</p>
      </v-col>
      <v-col cols = "auto" class="d-flex justify-end">
        <v-text-field
        variant = "outlined"
        density = "compact"
        v-model="search"
        append-inner-icon = "mdi-magnify"
        width = "250"
        label = "search"></v-text-field>
      </v-col>
     </v-row>
     <v-data-table-server
    v-model:items-per-page="itemsPerPage"
    :headers="headers"
    :items="serverItems"
    :items-length="totalItems"
    :loading="loading"
    :search="search"
    item-value="name"
    @update:options="loadItems"
  >
  <template v-slot:item.actions="{item}">
    <v-icon-btn @click="view_student(item)" class="cursor-pointer"><v-icon size="small">mdi-eye-outline</v-icon></v-icon-btn>
    </template>
</v-data-table-server>
    </v-container>
    
    </template>
    <script setup>
  import { ref } from 'vue'
  import axiosInst from '@/Services/api'
  import { useRouter } from 'vue-router'
   const router = useRouter()

   function move_to_details(){
    router.push('/details');
   }
  const headers = ref([
    {title: 'ID', key: 'user', align: 'start' },
    { title: 'Full Name', key: 'full_name', align: 'start' },
    { title: 'Registration Number', key: 'registration_number', align: 'end' },
    { title: 'National ID', key: 'national_id_number', align: 'end' },
    { title: 'Gender', key: 'student_gender', align: 'end' },
    { title: 'County', key: 'county', align: 'end' },
     { title: 'Constituency', key: 'constituency', align: 'end' },
      { title: 'Ward', key: 'ward', align: 'end' },
      {title:'Actions',key:'actions',align:'end'}

  ])
  const search = ref('')
  const serverItems = ref([])
  const loading = ref(true)
  const totalItems = ref(0)
  async function loadItems ({ page, itemsPerPage, sortBy }) {
    loading.value = true
     await axiosInst.get(`applications/get/personal-details/`,{
      params:{
        page:page,
        itemsPerPage:itemsPerPage,
        search:search.value
      }
     }).then(response =>{
       serverItems.value = response.data.results
       totalItems.value = response.data.count
       loading.value = false
     }).catch(error =>{
      console.log("error fetching Bursaries",error)
      loading.value = false
     })
     
  }
  function view_student(item){
    router.push({name:'StudentDetails',params:{id: item.user}})
  }
</script>