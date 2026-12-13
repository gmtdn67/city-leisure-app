<template>
  <div class="events-page">
    <AppHeader />

    <main class="events-page__container">
      <section class="events-page__heading">
        <div>
          <span class="events-page__eyebrow">
            City Leisure
          </span>

          <h1>Мероприятия</h1>

          <p>
            Найди интересные события и запланируй новые впечатления.
          </p>
        </div>
      </section>

      <section class="catalog">
        <div class="catalog__toolbar">
          <label class="catalog__search">
            <Search :size="19" />

            <input
              v-model="searchQuery"
              type="search"
              placeholder="Поиск мероприятий..."
            />
          </label>

          <label class="catalog__sort">
            <span>Сортировка:</span>

            <select v-model="sortBy">
              <option value="date">По дате</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
            </select>
          </label>
        </div>

        <div class="catalog__layout">
          <aside class="filters">
            <div class="filters__heading">
              <SlidersHorizontal :size="19" />
              <h2>Фильтры</h2>
            </div>

            <div class="filters__group">
              <label for="category">Категория</label>

              <select id="category" v-model="selectedCategory">
                <option
                  v-for="category in categoryOptions"
                  :key="category"
                  :value="category"
                >
                  {{ category }}
                </option>
              </select>
            </div>

            <div class="filters__group">
              <label for="price">Стоимость</label>

              <select id="price" v-model="selectedPrice">
                <option value="all">Любая стоимость</option>
                <option value="free">Бесплатные</option>
                <option value="paid">Платные</option>
              </select>
            </div>

            <button
              class="filters__reset"
              type="button"
              @click="resetFilters"
            >
              Сбросить фильтры
            </button>
          </aside>

          <section class="results">
            <div class="results__heading">
              <h2>Все мероприятия</h2>

              <span>
                Найдено: {{ filteredEvents.length }}
              </span>
            </div>

            <div v-if="filteredEvents.length" class="results__grid">
              <EventCard
                v-for="event in filteredEvents"
                :key="event.id"
                :event="event"
              />
            </div>

            <div v-else class="results__empty">
              <h3>Ничего не найдено</h3>

              <p>
                Попробуй изменить поисковый запрос или параметры фильтрации.
              </p>

              <button type="button" @click="resetFilters">
                Сбросить фильтры
              </button>
            </div>
          </section>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, SlidersHorizontal } from 'lucide-vue-next'

import AppHeader from '@/widgets/header/ui/AppHeader.vue'
import EventCard from '@/entities/event/ui/EventCard.vue'

import { mockEvents } from '@/entities/event/model/mockEvents'
import { categories } from '@/entities/category/model/mockCategories'

const searchQuery = ref('')
const selectedCategory = ref('Все категории')
const selectedPrice = ref('all')
const sortBy = ref('date')

const categoryOptions = computed(() => [
  'Все категории',
  ...categories.map((category) => category.name),
])

const filteredEvents = computed(() => {
  let result = [...mockEvents]

  const query = searchQuery.value.trim().toLowerCase()

  if (query) {
    result = result.filter((event) =>
      `${event.title} ${event.description} ${event.city}`
        .toLowerCase()
        .includes(query),
    )
  }

  if (selectedCategory.value !== 'Все категории') {
    result = result.filter(
      (event) => event.category === selectedCategory.value,
    )
  }

  if (selectedPrice.value === 'free') {
    result = result.filter((event) => event.price === 0)
  }

  if (selectedPrice.value === 'paid') {
    result = result.filter((event) => event.price > 0)
  }

  if (sortBy.value === 'price-asc') {
    result.sort((a, b) => a.price - b.price)
  }

  if (sortBy.value === 'price-desc') {
    result.sort((a, b) => b.price - a.price)
  }

  if (sortBy.value === 'date') {
    result.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    )
  }

  return result
})

function resetFilters() {
  searchQuery.value = ''
  selectedCategory.value = 'Все категории'
  selectedPrice.value = 'all'
  sortBy.value = 'date'
}
</script>

<style scoped lang="scss">
.events-page {
  min-height: 100vh;

  &__container {
    max-width: var(--container-width);
    margin: 0 auto;
    padding: 48px 20px 80px;
  }

  &__eyebrow {
    color: var(--color-primary);
    font-size: 13px;
    font-weight: 600;
  }

  &__heading {
    margin-bottom: 36px;

    h1 {
      margin: 12px 0;
      font-size: 36px;
    }

    p {
      color: var(--color-text-secondary);
    }
  }
}

.catalog {
  &__toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 28px;
  }

  &__search {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    max-width: 550px;
    padding: 14px 16px;
    background: #fff;
    border: 1px solid var(--color-border);
    border-radius: var(--border-radius-md);
    color: var(--color-text-secondary);

    input {
      width: 100%;
      border: none;
      outline: none;
    }
  }

  &__sort {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--color-text-secondary);
    font-size: 14px;

    select {
      padding: 12px;
      background: #fff;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-md);
    }
  }

  &__layout {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 30px;
  }
}

.filters {
  height: fit-content;
  padding: 20px;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);

  &__heading {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 24px;

    h2 {
      margin: 0;
      font-size: 18px;
    }
  }

  &__group {
    display: grid;
    gap: 10px;
    margin-bottom: 22px;

    label {
      font-size: 14px;
      font-weight: 600;
    }

    select {
      width: 100%;
      padding: 11px;
      background: #fff;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-md);
    }
  }

  &__reset {
    width: 100%;
    padding: 12px;
    color: var(--color-primary);
    background: transparent;
    border: 1px solid var(--color-primary);
    border-radius: var(--border-radius-md);
  }
}

.results {
  &__heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 22px;

    h2 {
      margin: 0;
      font-size: 21px;
    }

    span {
      color: var(--color-text-secondary);
      font-size: 14px;
    }
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
  }

  &__empty {
    padding: 70px 20px;
    text-align: center;
    background: #fff;
    border: 1px solid var(--color-border);
    border-radius: var(--border-radius-lg);

    p {
      color: var(--color-text-secondary);
    }

    button {
      margin-top: 12px;
      padding: 12px 20px;
      color: #fff;
      background: var(--color-primary);
      border: 0;
      border-radius: var(--border-radius-md);
    }
  }
}

@media (max-width: 900px) {
  .catalog__layout {
    grid-template-columns: 1fr;
  }

  .results__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .catalog__toolbar {
    align-items: stretch;
    flex-direction: column;
  }

  .catalog__sort {
    justify-content: space-between;
  }

  .results__grid {
    grid-template-columns: 1fr;
  }

  .events-page__heading h1 {
    font-size: 30px;
  }
}
</style>