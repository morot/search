<template>
  <div class="search-bar">
    <InputText
      v-model="localQuery"
      type="text"
      placeholder="Search..."
      class="search-input"
    >
      <template #append>
        <Button
          label="Search"
          icon="pi pi-search"
          @click="handleSearch"
          class="search-button"
        />
      </template>
    </InputText>
  </div>
</template>

<script>
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'

export default {
  components: {
    InputText,
    Button
  },
  
  setup(props, { emit }) {
    const localQuery = ref(props.modelValue || '')

    const handleSearch = () => {
      emit('search', localQuery.value)
    }

    return {
      localQuery,
      handleSearch
    }
  }
}