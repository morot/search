<template>
  <div class="search-filters">
    <div class="filter-group" v-for="(filter, index) in filters" :key="index">
      <div class="filter-header">
        <label>{{ filter.label }}</label>
      </div>
      
      <div class="filter-content">
        <component
          :is="filter.type"
          v-model="filter.value"
          @update:modelValue="val => handleFilterChange(filter.field, val)"
          v-bind="filter.props"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import Dropdown from 'primevue/dropdown'
import Calendar from 'primevue/calendar'
import Checkbox from 'primevue/checkbox'

export default {
  components: {
    Dropdown,
    Calendar,
    Checkbox
  },
  
  setup(props, { emit }) {
    const filters = ref([
      {
        field: 'status',
        label: 'Status',
        type: 'Dropdown',
        value: null,
        props: {
          options: ['Active', 'Inactive', 'Pending']
        }
      },
      {
        field: 'date',
        label: 'Date Range',
        type: 'Calendar',
        value: null,
        props: {
          selectionMode: 'range'
        }
      },
      {
        field: 'priority',
        label: 'Priority',
        type: 'Checkbox',
        value: false,
        props: {
          binary: true
        }
      }
    ])

    const handleFilterChange = (field, value) => {
      const filterIndex = filters.value.findIndex(f => f.field === field)
      if (filterIndex >= 0) {
        filters.value[filterIndex].value = value
      }
      emit('update-filters', { ...filters.value })
    }

    return {
      filters,
      handleFilterChange
    }
  }
}