<template>
    <v-container class = bg-grey-lighten-4>
          <p class="text-h6 pa-2 font-weight-bold">Good Afternoon, Brayan</p>
          <v-row class = "pa-2" justify="space-around" >
            <v-card class="pa-3" >
              <v-row>
                 <v-col cols="7">
               <p class="text-subtitle-1">Total Applications</p>
               </v-col>
                <v-col>
               <v-sheet :height="60" :width="60" rounded color="primary" class="d-flex justify-center align-center"><v-icon >mdi-file</v-icon></v-sheet>
               </v-col>
              </v-row>
                <p class="text-h4 font-weight-bold text-primary">{{total_applications}}</p>
            </v-card>
             <v-card class="pa-3" >
              <v-row>
                 <v-col cols="7">
               <p class="text-subtitle-1">Pending Verifications</p>
               </v-col>
                <v-col>
               <v-sheet :height="60" :width="60" rounded color="yellow" class="d-flex justify-center align-center"><v-icon color="white" >mdi-shield-check</v-icon></v-sheet>
               </v-col>
              </v-row>
                <p class="text-h4 font-weight-bold text-yellow">{{ total_pending_bursaries }}</p>
            </v-card>
              <v-card class="pa-3" >
              <v-row>
                 <v-col cols="7">
               <p class="text-subtitle-1">Approved Applications</p>
               </v-col>
                <v-col>
               <v-sheet :height="60" :width="60" rounded color="success" class="d-flex justify-center align-center"><v-icon >mdi-check-circle</v-icon></v-sheet>
               </v-col>
              </v-row>
                <p class="text-h4 font-weight-bold text-success">{{ total_approved_bursaries }}</p>
            </v-card>
              <v-card class="pa-3" >
              <v-row>
                 <v-col cols="7">
               <p class="text-subtitle-1">Total Disbursed</p>
               </v-col>
                <v-col>
               <v-sheet :height="60" :width="60" rounded color="blue-lighten-1" class="d-flex justify-center align-center"><v-icon >mdi-file</v-icon></v-sheet>
               </v-col>
              </v-row>
                <p class="text-h4 font-weight-bold text-blue-lighten-1">{{ sum }}</p>
            </v-card>
          </v-row>
          <v-card 
          class="pa-3 mt-4"
          >
          <v-card-title>
            <span>Recent Applications</span>
            <span class="float-right"><v-btn size="small" to="/applications" class="bg-primary" variant="outlined" >View All</v-btn></span>
          </v-card-title>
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
  <template v-slot:item.bursary_status="{item}">
    <v-chip :color ="item.bursary_status ==='Approved'? 'green' : item.bursary_status === 'Pending' ? 'yellow' : 'red'" size="small" variant="outlined" density="comfortable">{{ item.bursary_status }}</v-chip>
  </template>
  <template v-slot:item.bursary_amount="{item}">
    <span class="text-primary font-weight-bold">Ksh {{ item.bursary_amount }}</span>
  </template>
</v-data-table-server>
        </v-card>
    </v-container>
  
    
    </template>
    <script setup>
  import { ref,onMounted } from 'vue'
  import axiosInst from '@/Services/api'

  const itemsPerPage = ref(5)
  const headers = ref([
    {
      title: 'ID Number',
      align: 'start',
      sortable: false,
      key: 'national_id_number',
    },
    { title: 'Full Name', key: 'student_name', align: 'end' },
    { title: 'Bursary Applied', key: 'bursary_title', align: 'end' },
    { title: 'Bursary Status', key: 'bursary_status', align: 'end' },
    { title: 'Amount', key: 'bursary_amount', align: 'end' },
  
  ])
  const search = ref('')
  const serverItems = ref([])
  const loading = ref(true)
  const totalItems = ref(0)
  function loadItems ({ page, itemsPerPage, sortBy }) {
   axiosInst.get('applications/recent-applications/',{
    params:{
      page:page,
      itemsPerPage:itemsPerPage,
    }
   }).then(response =>{
    serverItems.value = response.data
    totalItems.value = response.data.count
    loading.value = false
   }).catch(error => {
    console.log("error fetching applications",error)
     loading.value = false
   })
  }
  const total_applications = ref(0)
  const total_approved_bursaries = ref(0)
  const total_pending_bursaries = ref(0)
  function get_bursary_count(){
    axiosInst.get('applications/bursary-status/').then(response =>{
      total_applications.value = response.data.total_applications
      total_approved_bursaries.value = response.data.approved_applications
      total_pending_bursaries.value = response.data.pending_applications
    })
  }
  const total_disbursed = ref(0)
  const sum = ref(0)
  function get_total_disbursed(){
    axiosInst.get('applications/payments/').then(response =>{
      const data = response.data
      total_disbursed.value = data.reduce((acc,item) => {
        const amount = parseFloat(item.bursary_amount) || 0
        return acc + amount
      },0)
      sum.value += total_disbursed.value

    }).catch(error =>{
      console.log("error fetching payments",error)
    })
  }
  onMounted(()=>{
    get_bursary_count()
    get_total_disbursed()
  })
</script>