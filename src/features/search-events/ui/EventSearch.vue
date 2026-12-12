<template>
  <form class="event-search" @submit.prevent="handleSearch">
    <Search :size="20" class="event-search__icon" />

    <input
      v-model="searchQuery"
      type="search"
      placeholder="Какое мероприятие ищем?"
      aria-label="Поиск мероприятий"
    />

    <button type="submit">
      Найти
    </button>
  </form>
</template>

<script setup lang="ts">
    import { ref } from 'vue'
    import { Search } from 'lucide-vue-next'

    const searchQuery = ref('')

    const emit = defineEmits<{
        search: [query: string]
    }>()

    function handleSearch() {
        emit('search', searchQuery.value.trim())
    }
</script>

<style scoped lang="scss">
.event-search {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 650px;
  width: 100%;
  margin: 32px auto 0;
  padding: 8px 8px 8px 18px;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
  box-shadow: 0 10px 30px rgb(0 0 0 / 5%);

  &__icon {
    flex-shrink: 0;
    color: var(--color-text-secondary);
  }

  input {
    flex: 1;
    min-width: 0;
    padding: 10px 0;
    border: none;
    outline: none;
  }

  button {
    padding: 13px 24px;
    color: #fff;
    background: var(--color-primary);
    border: none;
    border-radius: var(--border-radius-md);
  }
}
</style>