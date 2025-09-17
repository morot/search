<template>
  <div class="search-results">
    <div class="results-container">
      <div 
        v-for="(result, index) in results" 
        :key="index"
        class="result-item"
      >
        <div class="result-header">
          <h3 class="result-title">{{ result._source.title }}</h3>
          <div class="result-score">Score: {{ result._score }}</div>
        </div>
        <div class="result-content">
          <p class="result-author">Author: {{ result._source.author }}</p>
          <p class="result-date">Date: {{ result._source.date }}</p>
          <p class="result-text">{{ result._source.content }}</p>
        </div>
      </div>
      
      <div class="pagination-container">
        <Pagination 
          v-model="currentPage"
          :total="total"
          :rows="10"
          @page="onPage($event)"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import Pagination from 'primevue/pagination'

export default {
  components: {
    Pagination
  },
  
  props: {
    results: {
      type: Array,
      default: () => []
    },
    total: {
      type: Number,
      default: 0
    },
    isLoading: {
      type: Boolean,
      default: false
    }
  },

  emits: ['page-change', 'sort-change'],

  setup(props, { emit }) {
    const currentPage = ref(1)
    
    const onPage = (event) => {
      emit('page-change', event.page + 1)
    }

    const sortOptions = [
      { label: 'Relevance', value: 'relevance' },
      { label: 'Date', value: 'date' },
      { label: 'Title', value: 'title' }
    ]

    const onSortChange = (event) => {
      emit('sort-change', event.target.value)
    }

    return {
      currentPage,
      onPage,
      sortOptions,
      onSortChange
    }
  }
}