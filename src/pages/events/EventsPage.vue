<template>
  <div class="events-page">
    <AppHeader />

    <main class="events-page__container">
      <section class="events-page__heading">
        <span class="events-page__eyebrow">City Leisure</span>

        <h1>Мероприятия</h1>

        <p>
          Найди интересные события и запланируй новые впечатления.
        </p>
      </section>

      <section class="catalog">
        <div class="catalog__layout">
          <aside class="filters">
            <div class="filters__heading">
              <SlidersHorizontal :size="19" />
              <h2>Фильтры</h2>
            </div>

            <div class="filters__group">
              <label for="city">Город</label>

              <input
                id="city"
                v-model="filters.city"
                type="text"
                placeholder="Например, Казань"
              />
            </div>

            <div class="filters__group">
              <label for="category">Категория</label>

              <select
                id="category"
                v-model="filters.category"
                :disabled="categoriesLoading"
              >
                <option value="">Все категории</option>

                <option
                  v-for="category in categories"
                  :key="category.id"
                  :value="category.slug"
                >
                  {{ category.name }}
                </option>
              </select>
            </div>

            <div class="filters__group">
              <label for="dateFrom">Дата с</label>

              <input
                id="dateFrom"
                v-model="filters.dateFrom"
                type="date"
              />
            </div>

            <div class="filters__group">
              <label for="dateTo">Дата по</label>

              <input
                id="dateTo"
                v-model="filters.dateTo"
                type="date"
              />
            </div>

            <div class="filters__group">
              <label for="minPrice">Цена от (₽)</label>

              <input
                id="minPrice"
                v-model="filters.minPrice"
                type="number"
                min="0"
                placeholder="0"
              />
            </div>

            <div class="filters__group">
              <label for="maxPrice">Цена до (₽)</label>

              <input
                id="maxPrice"
                v-model="filters.maxPrice"
                type="number"
                min="0"
                placeholder="5000"
              />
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
            <div class="catalog__search">
              <Search :size="20" />

              <input
                v-model="filters.search"
                type="text"
                placeholder="Поиск мероприятий..."
              />

              <button
                v-if="filters.search"
                type="button"
                @click="filters.search = ''"
                aria-label="Очистить поиск"
              >
                <X :size="18" />
              </button>
            </div>
            <div class="results__heading">
              <div>
                <h2>Все мероприятия</h2>
                <span>Найдено: {{ total }}</span>
              </div>

              <label class="results__sort">
                <span>Сортировка:</span>

                <select v-model="filters.sortBy">
                  <option value="date">По дате</option>
                  <option value="price">По стоимости</option>
                </select>

                <select v-model="filters.sortOrder">
                  <option value="asc">По возрастанию</option>
                  <option value="desc">По убыванию</option>
                </select>
              </label>
            </div>

            <div v-if="loading" class="results__state">
              Загружаем мероприятия...
            </div>

            <div v-else-if="error" class="results__state results__state--error">
              <p>{{ error }}</p>

              <button type="button" @click="loadEvents">
                Повторить
              </button>
            </div>

            <div v-else-if="cardEvents.length" class="results__grid">
              <EventCard
                v-for="event in cardEvents"
                :key="event.id"
                :event="event"
              />
            </div>

            <div v-else class="results__empty">
              <h3>Мероприятия не найдены</h3>

              <p>
                Попробуй изменить параметры фильтрации.
              </p>

              <button type="button" @click="resetFilters">
                Сбросить фильтры
              </button>
            </div>

            <div
              v-if="!loading && !error && totalPages > 1"
              class="pagination"
            >
              <button
                type="button"
                :disabled="page === 1"
                @click="changePage(page - 1)"
              >
                Назад
              </button>

              <span>
                Страница {{ page }} из {{ totalPages }}
              </span>

              <button
                type="button"
                :disabled="page === totalPages"
                @click="changePage(page + 1)"
              >
                Далее
              </button>
            </div>
          </section>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { Search, X, SlidersHorizontal } from 'lucide-vue-next'
import AppHeader from '@/widgets/header/ui/AppHeader.vue'
import EventCard from '@/entities/event/ui/EventCard.vue'
import { eventsApi } from '@/entities/event/api/events.api'
import { mapEventToCard } from '@/entities/event/model/event.mapper'
import type { EventDto } from '@/entities/event/model/api.types'
import { categoriesApi } from '@/entities/category/api/categories.api'
import type { CategoryDto } from '@/entities/category/model/category.types'

const events = ref<EventDto[]>([])
const categories = ref<CategoryDto[]>([])
const categoriesLoading = ref(false)
const loading = ref(false)
const error = ref<string | null>(null)

const total = ref(0)

const filters = reactive({
  city: '',
  dateFrom: '',
  dateTo: '',
  minPrice: '',
  maxPrice: '',
  sortBy: 'date' as 'date' | 'price',
  sortOrder: 'asc' as 'asc' | 'desc',
  category: '',
  search: ''
})

const page = ref(1)
const pageSize = ref(10)

const totalPages = computed(() =>
  Math.ceil(total.value / pageSize.value),
)

const cardEvents = computed(() =>
  events.value.map(mapEventToCard),
)

async function loadEvents() {
  loading.value = true
  error.value = null

  try {
    const response = await eventsApi.getAll({
      city: filters.city.trim() || undefined,
      dateFrom: filters.dateFrom
        ? new Date(`${filters.dateFrom}T00:00:00`).toISOString()
        : undefined,
      dateTo: filters.dateTo
        ? new Date(`${filters.dateTo}T23:59:59.999`).toISOString()
        : undefined,
      minPrice: filters.minPrice
        ? Number(filters.minPrice) * 100
        : undefined,
      maxPrice: filters.maxPrice
        ? Number(filters.maxPrice) * 100
        : undefined,
      sortBy: filters.sortBy,
      sortOrder: filters.sortOrder,
      page: page.value,
      pageSize: pageSize.value,
      category: filters.category || undefined,
      search: filters.search.trim() || undefined
    })

    events.value = response.items
    total.value = response.total
  } catch (err) {
    console.error('Failed to load events:', err)

    error.value = 'Не удалось загрузить мероприятия. Попробуйте позже.'
    events.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

async function loadCategories() {
  categoriesLoading.value = true
 
  try {
    categories.value = await categoriesApi.getAll()
  } catch (err) {
    console.error('Failed to load categories: ', err)
  } finally {
    categoriesLoading.value = false
  }
}
function resetFilters() {
  filters.city = ''
  filters.dateFrom = ''
  filters.dateTo = ''
  filters.minPrice = ''
  filters.maxPrice = ''
  filters.sortBy = 'date'
  filters.sortOrder = 'asc'
  filters.category = ''
  page.value = 1
  filters.search = ''
}

function changePage(value: number) {
  if (value < 1 || value > totalPages.value) return

  page.value = value
}

watch(
  filters,
  () => {
    page.value = 1
    loadEvents()
  },
)

watch(page, loadEvents)

onMounted(() => {
  loadEvents()
  loadCategories()
})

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
  
  &__search {
    min-width: 620px;
    margin-bottom: 20px;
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

.filters {
  &__group {
    input {
      width: 100%;
      min-width: 0;
      padding: 11px;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-md);
      outline: none;

      &:focus {
        border-color: var(--color-primary);
      }
    }
  }
}

.results {
  &__heading {
    > div {
      display: grid;
      gap: 8px;
    }
  }

  &__sort {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;

    span {
      color: var(--color-text-secondary);
      font-size: 13px;
    }

    select {
      padding: 10px;
      background: #fff;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-md);
    }
  }

  &__state {
    padding: 60px 20px;
    text-align: center;
    background: #fff;
    border-radius: var(--border-radius-lg);

    &--error {
      color: #dc2626;
    }

    button {
      margin-top: 12px;
      padding: 10px 18px;
      color: #fff;
      background: var(--color-primary);
      border: 0;
      border-radius: var(--border-radius-md);
    }
  }
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 32px;

  span {
    font-size: 14px;
    color: var(--color-text-secondary);
  }

  button {
    padding: 10px 18px;
    color: var(--color-primary);
    background: #fff;
    border: 1px solid var(--color-border);
    border-radius: var(--border-radius-md);

    &:disabled {
      cursor: not-allowed;
      opacity: 0.4;
    }
  }
}

 
</style>