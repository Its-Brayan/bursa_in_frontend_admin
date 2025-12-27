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
                <v-btn color="primary" @click="openDialog" class="ma-2 text-capitalize" dark prepend-icon="mdi-plus">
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
                    required></v-text-field>
                    <v-text-field 
                    label="Amount"
                    variant="outlined"
                    density="compact"
                    required>
                    </v-text-field>
                    <v-select
                    :items="['Degree','Diploma','Certificate']"
                    label = "Level of Study"
                    variant = "outlined"
                    density = "compact"
                    required></v-select>
                    <v-text-field
                    label="Required Age"
                    variant = "outlined"
                    density = "compact"
                    required></v-text-field>
                      <v-text-field
                      label="Application Deadline"
                      variant="outlined"
                      density ="compact"
                      type="date"
                      class="no-native-icon"
                      v-model="deadline"
                      required></v-text-field>
                      <v-text-field
                      label = "Fund Limit"
                      variant = "outlined"
                      density = "compact"
                      required></v-text-field>
                      <v-btn color = "primary" class = "text-capitalize" width="100vw" dark>
                        Create Bursary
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
  ></v-data-table-server>

        </v-container>
</template>
<script setup>
  import { ref } from 'vue'
 const dialog = ref(false)
 function openDialog(){
    dialog.value = true
 }
  const desserts = [
    {
      name: 'Frozen Yogurt',
      calories: 159,
      fat: 6,
      carbs: 24,
      protein: 4,
      iron: '1',
    },
    {
      name: 'Jelly bean',
      calories: 375,
      fat: 0,
      carbs: 94,
      protein: 0,
      iron: '0',
    },
    {
      name: 'KitKat',
      calories: 518,
      fat: 26,
      carbs: 65,
      protein: 7,
      iron: '6',
    },
    {
      name: 'Eclair',
      calories: 262,
      fat: 16,
      carbs: 23,
      protein: 6,
      iron: '7',
    },
    {
      name: 'Gingerbread',
      calories: 356,
      fat: 16,
      carbs: 49,
      protein: 3.9,
      iron: '16',
    },
    {
      name: 'Ice cream sandwich',
      calories: 237,
      fat: 9,
      carbs: 37,
      protein: 4.3,
      iron: '1',
    },
    {
      name: 'Lollipop',
      calories: 392,
      fat: 0.2,
      carbs: 98,
      protein: 0,
      iron: '2',
    },
    {
      name: 'Cupcake',
      calories: 305,
      fat: 3.7,
      carbs: 67,
      protein: 4.3,
      iron: '8',
    },
    {
      name: 'Honeycomb',
      calories: 408,
      fat: 3.2,
      carbs: 87,
      protein: 6.5,
      iron: '45',
    },
    {
      name: 'Donut',
      calories: 452,
      fat: 25,
      carbs: 51,
      protein: 4.9,
      iron: '22',
    },
  ]
  const FakeAPI = {
    async fetch ({ page, itemsPerPage, sortBy }) {
      return new Promise(resolve => {
        setTimeout(() => {
          const start = (page - 1) * itemsPerPage
          const end = start + itemsPerPage
          const items = desserts.slice()
          if (sortBy.length) {
            const sortKey = sortBy[0].key
            const sortOrder = sortBy[0].order
            items.sort((a, b) => {
              const aValue = a[sortKey]
              const bValue = b[sortKey]
              return sortOrder === 'desc' ? bValue - aValue : aValue - bValue
            })
          }
          const paginated = items.slice(start, end === -1 ? undefined : end)
          resolve({ items: paginated, total: items.length })
        }, 500)
      })
    },
  }
  const itemsPerPage = ref(5)
  const headers = ref([
    {
      title: 'Dessert (100g serving)',
      align: 'start',
      sortable: false,
      key: 'name',
    },
    { title: 'Calories', key: 'calories', align: 'end' },
    { title: 'Fat (g)', key: 'fat', align: 'end' },
    { title: 'Carbs (g)', key: 'carbs', align: 'end' },
    { title: 'Protein (g)', key: 'protein', align: 'end' },
    { title: 'Iron (%)', key: 'iron', align: 'end' },
  ])
  const search = ref('')
  const serverItems = ref([])
  const loading = ref(true)
  const totalItems = ref(0)
  function loadItems ({ page, itemsPerPage, sortBy }) {
    loading.value = true
    FakeAPI.fetch({ page, itemsPerPage, sortBy }).then(({ items, total }) => {
      serverItems.value = items
      totalItems.value = total
      loading.value = false
    })
  }
</script>