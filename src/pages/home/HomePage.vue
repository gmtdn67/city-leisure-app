<template>
  <div class="home-page">
    <AppHeader />

    <main>
      <section class="hero">
        <div class="hero__content">
          <span class="hero__badge">
            Твой город. Твои впечатления.
          </span>

          <h1>
            Открой для себя
            <span>свой город</span>
          </h1>

          <p>
            Находи интересные мероприятия, открывай новые места
            и создавай незабываемые впечатления.
          </p>

          <EventSearch @search="handleSearch" />
        </div>
      </section>

      <section class="categories">
        <div class="categories__container">
          <h2>Популярные категории</h2>

          <div class="categories__list">
            <button
              v-for="category in categories"
              :key="category.id"
              class="categories__item"
              type="button"
            >
              <span>{{ category.icon }}</span>
              {{ category.name }}
            </button>
          </div>
        </div>
      </section>

      <PopularEvents />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import AppHeader from '@/widgets/header/ui/AppHeader.vue'
import PopularEvents from '@/widgets/popular-events/ui/PopularEvents.vue'
import EventSearch from '@/features/search-events/ui/EventSearch.vue'

import { categories } from '@/entities/category/model/mockCategories'

const searchQuery = ref('')

function handleSearch(query: string) {
  searchQuery.value = query

  console.log('Search:', query)
}
</script>

<style scoped lang="scss">
.hero {
  padding: 100px 20px 110px;
  background: linear-gradient(135deg, #eef2ff, #f5f3ff);

  &__content {
    max-width: 850px;
    margin: 0 auto;
    text-align: center;
  }

  &__badge {
    display: inline-block;
    padding: 8px 16px;
    color: var(--color-primary);
    background: #fff;
    border-radius: 30px;
    font-size: 13px;
    font-weight: 600;
  }

  h1 {
    margin: 28px 0 16px;
    font-size: clamp(36px, 6vw, 64px);
    line-height: 1.1;

    span {
      display: block;
      color: var(--color-primary);
    }
  }

  p {
    max-width: 600px;
    margin: 0 auto;
    color: var(--color-text-secondary);
    font-size: 18px;
    line-height: 1.6;
  }
}

.categories {
  padding: 50px 20px 20px;

  &__container {
    max-width: var(--container-width);
    margin: 0 auto;
  }

  h2 {
    margin: 0 0 24px;
    font-size: 24px;
  }

  &__list {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 20px;
    background: #fff;
    border: 1px solid var(--color-border);
    border-radius: 30px;
    transition: border-color 0.2s ease;

    &:hover {
      border-color: var(--color-primary);
    }

    span {
      font-size: 20px;
    }
  }
}

@media (max-width: 600px) {
  .hero {
    padding: 70px 20px;

    p {
      font-size: 15px;
    }
  }

  .categories {
    padding-top: 35px;
  }
}
</style>