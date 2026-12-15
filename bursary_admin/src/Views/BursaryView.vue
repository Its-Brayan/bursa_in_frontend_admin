<template>
    <div>
        <v-row class="pa-3" justify="space-between">
            <v-col cols="6">
                <p class="text-h6">Bursaries</p>
            </v-col>
           
            <v-col  cols="6" class="d-flex justify-end ga-2">
                <v-text-field
                v-model="search"
                variant="outlined"
                density = 'compact'
                append-inner-icon="mdi-magnify"
                label="search"
                class="pt-1"
                ></v-text-field>
                <v-btn color="primary" @click="openDialog()" class="ma-2 text-capitalize" dark prepend-icon="mdi-plus">
                  Add Bursary
                </v-btn>
               
            </v-col>
        </v-row>
        </div>
        <v-container>
        <v-dialog
        v-model="dialog" max-width = "400">
         <v-card>
            <v-card-title>
             <span><v-icon>mdi-account-school-outline</v-icon></span>
             <span class="text-subtitle-1 ">Bursary</span>
             <span class="float-right"><v-icon @click="dialog=false">mdi-close-circle-outline</v-icon></span>
            </v-card-title>
            <v-card-text>
                <v-form>
                    <v-text-field
                    label="Bursary Name"
                    variant="outlined"
                    density="compact"
                    v-model="form.title"
                    required></v-text-field>
                    <v-text-field 
                    label="Amount"
                    variant="outlined"
                    v-model = "form.amount"
                    density="compact"
                    required>
                    </v-text-field>               
                     <v-select
                         label="County"
                         variant = "outlined"
                        :items="counties"
                        item-title="name"
                        item-value="name"
                        v-model="form.county"
                        return-object
                        @update:modelValue="handlecountychange">
                     </v-select>
                     <v-select
                     @update:model-value="handconstituencychange"
                        label="Constituency"
                        :items="constituencies"
                        variant = "outlined"
                        item-title="name"
                        item-value="name"
                        v-model="form.constituency"
                        return-object
                        :disabled="!form.county"
                         />
                      <v-text-field
                      label="Application Deadline"
                      variant="outlined"
                      density ="compact"
                      type="date"
                      class="no-native-icon"
                      v-model="form.application_deadline"
                      required></v-text-field>
                      <!-- <v-text-field
                      label = "Fund Limit"
                      variant = "outlined"
                      density = "compact"
                      required></v-text-field> -->
                      <v-btn :text="isEditing ? 'Update Bursary' : 'Create Bursary'" color = "primary" class = "text-capitalize" width="100vw" dark @click="createbursary">
                
                      </v-btn>
                    
                </v-form>
            </v-card-text>
            </v-card>
        </v-dialog>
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
  <v-icon size="small" class="pr-4" @click="openDialog(item)" color="primary">mdi-pencil</v-icon>
  <v-icon size="small" @click="deletebursary(item.id)">mdi-trash-can-outline</v-icon>
  </template>
  <template v-slot:item.amount="{item}">
    <span class="text-primary font-weight-bold">Ksh {{ item.amount }}</span>
  </template>
</v-data-table-server>

        </v-container>
</template>
<script setup>
  import { ref,onMounted } from 'vue'
  import axiosInst from '@/Services/api'

 const dialog = ref(false)
 const isEditing = ref(false)
 const bursaryId = ref(null)
const counties = ref([])
const constituencies = ref([])
const wards = ref([])
// 🔥 Transform function

// const transformData = (data) => {
//   if (!data || typeof data !== 'object') {
//     console.warn('Invalid data passed to transformData:', data)
//     return []
//   }

//   return Object.keys(data).map(countyName => ({
//     name: countyName,
//     constituencies: Object.keys(data[countyName] || {}).map(constName => ({
//       name: constName,
//       wards: data[countyName][constName] || []
//     }))
//   }))
// }
 const fetchareas = async () => {
    try{
        const res = await fetch("https://kenyaareadata.vercel.app/api/counties?apiKey=keyPub1569gsvndc123kg9sjhg")
        const data = await res.json()
        counties.value = data.data
    }catch(error){
        console.error('Failed to fetch areas',error)
    }
 }

const handlecountychange = async () => {
  if (form.value.county) {
    const res = await fetch(`https://kenyaareadata.vercel.app/api/constituencies?apiKey=keyPub1569gsvndc123kg9sjhg&county=${form.value.county.name}`)
    const response = await res.json()
    constituencies.value = response.data
    form.value.constituency = null
    wards.value = []
  } else {
    constituencies.value = []
    form.value.constituency = null
    wards.value = []
  }
}
const handconstituencychange = async () =>{
  try{
    if(form.value.constituency){

  const res = await fetch(`https://kenyaareadata.vercel.app/api/wards?apiKey=keyPub1569gsvndc123kg9sjhg&county=${encodeURIComponent(form.value.county.name)}&constituency=${encodeURIComponent(form.value.constituency.name)}`)
  const response = await res.json()
  wards.value = response.data
  }
  else{
    wards.value = []

  }
}catch(error){
  console.error("Failed to fetch wards",wards)
}
}
 function openDialog(item){
    dialog.value = true
    if(item){
        isEditing.value = true
        bursaryId.value = item.id
        form.value ={
            title:item.title,
            amount:item.amount,
            county:item.county,
            constituency:item.constituency,
            application_deadline:item.application_deadline,
        }
    }
    else{
        isEditing.value = false
        form.value = {
            title:'',
            amount:'',
            county:'',
            constituency:'',
            application_deadline:''
        }
    }
    
 }
  
  const itemsPerPage = ref(5)
  const headers = ref([
   
    { title: 'Title', key: 'title', align: 'start' },
    { title: 'Amount', key: 'amount', align: 'end',color:'primary' },
    { title: 'Application Deadline', key: 'application_deadline', align: 'end' },
    { title: 'Action', key: 'actions', align: 'end' },
  ])
  const search = ref('')
  const serverItems = ref([])
  const loading = ref(true)
  const totalItems = ref(0)

  async function loadItems ({ page, itemsPerPage, sortBy }) {
    loading.value = true
   await axiosInst.get('programs/createbursary/',{
    params:{
        page:page,
        itemsPerPage:itemsPerPage,
        search:search.value,
    }
   }).then(response =>{
    serverItems.value = response.data.results
    totalItems.value = response.data.count
    loading.value = false
    dialog.value = false
   }
    
   ).catch(error =>{
    console.error("Error fetching bursaries:",error)
    loading.value = false
   })
  }
  let form = ref({
    title:'',
    amount:'',
    county:'',
    constituency:'',
    application_deadline:'',

  })
  async function createbursary(){
    const formdata = {
        ...form.value,
        county: form.value.county?.name,
        constituency: form.value.constituency?.name
    }
    if(!isEditing.value){
await axiosInst.post('programs/createbursary/',formdata)
    .then(response =>{
        console.log("Bursary created successfully:",response.data)
        loadItems({page:1,itemsPerPage:itemsPerPage.value})
    }).catch(error =>{
        console.error("Error creating bursary",error)
    })
    }
    else{
        //update bursary logic here
        await axiosInst.put(`programs/bursarydetail/${bursaryId.value}/`,formdata)
        .then(response =>{
            console.log("Bursary updated successfully:",response.data)
            dialog.value = false
            loadItems({page:1,itemsPerPage:itemsPerPage.value})
        }).catch(error=>{
            console.error("Error updating bursary",error)
        })
    }
    
  }
  function deletebursary(id){
    axiosInst.delete(`programs/bursarydetail/${id}/`)
    .then(response =>{
        console.log("Bursary deleted successfully:",response.data)
        loadItems({page:1,itemsPerPage:itemsPerPage.value})

    }).catch(error =>{
        console.error("Error deleting bursary",error)
    })
  }
  onMounted(()=>{
    fetchareas()
  }

  )
</script>