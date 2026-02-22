<template>
    <v-container>
    <v-row class="mb-4" justify="space-between">
    <v-col cols="6" >
    <p class="text-h5 font-weight-bold">Payments</p>
    </v-col>
      <v-col cols="auto" class="d-flex justify-end">
      <v-text-field variant="outlined" density="compact" append-inner-icon="mdi-magnify" width="250" label="Search" v-model="search" ></v-text-field>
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
    <template v-slot:item.bursary_status="{item}">
    <v-chip color="green" size="small" variant="outlined" density="comfortable">{{ item.bursary_status }}</v-chip>
  </template>
</v-data-table-server>

    </v-container> 
</template>
<script setup>
 import { ref } from 'vue'
import axiosInst from '@/Services/api'

  const itemsPerPage = ref(5)
  const headers = ref([
    {
      title: 'National ID',
      align: 'start',
      sortable: false,
      key: 'national_id_number',
    },
    { title: 'Name', key: 'student_name', align: 'end' },
    { title: 'Bursary Applied', key:'bursary_title', align: 'end' },
    { title: 'Status', key: 'bursary_status', align: 'end' },
    { title: 'Amount', key: 'bursary_amount', align: 'end' },
  ])
  const search = ref('')
  const serverItems = ref([])
  const loading = ref(true)
  const totalItems = ref(0)
  async function loadItems ({ page, itemsPerPage, sortBy }) {
    loading.value = true
    await axiosInst.get('applications/payments/',{
      params:{
        page:page,
        search:search.value,
        itemsPerPage:itemsPerPage,
      }
    }).then((response)=>{
      serverItems.value = response.data
      totalItems.value = response.data.length
      loading.value = false
    }).catch((error)=>{
      console.log("error fetching student details",error)
      loading.value = false
    })
  }
</script>