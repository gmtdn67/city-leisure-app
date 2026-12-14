<template>
      <article class="event-card">
        <div class="event-card__image">
            <img
                v-if="event.image"
                :src="event.image"
                :alt="event.title"
                loading="lazy"
            />

            <div v-else class="event-card__placeholder">
                <CalendarDays :size="40" />
            </div>

            <span class="event-card__category">
                {{ event.category }}
            </span>
        </div>

        <span class="event-card__category">
            {{ event.category }}
        </span>

        <div class="event-card__content">
        <h3 class="event-card__title">
            {{ event.title }}
        </h3>

        <p class="event-card__description">
            {{ event.description }}
        </p>

        <div class="event-card__info">
            <div>
            <CalendarDays :size="16" />
            <span>{{ event.date }}</span>
            </div>

            <div>
            <Clock :size="16" />
            <span>{{ event.time }}</span>
            </div>

            <div>
            <MapPin :size="16" />
            <span>{{ event.city }}</span>
            </div>
        </div>

        <div class="event-card__footer">
            <span class="event-card__price">
            {{ event.price === 0 ? 'Бесплатно' : `${event.price} ₽` }}
            </span>

            <span class="event-card__age">
            {{ event.ageRating }}
            </span>
        </div>
        </div>
    </article>
</template>

<script setup lang="ts">
import type { Event } from '@/entities/event/model/types'
import { CalendarDays, Clock, MapPin } from 'lucide-vue-next'

defineProps<{
        event: Event
    }>()
</script>

<style scoped lang="scss">
.event-card {
  overflow: hidden;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgb(0 0 0 / 8%);
  }

  &__image {
    position: relative;
    height: 210px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__category {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 6px 12px;
    color: #fff;
    background: rgb(17 24 39 / 75%);
    border-radius: 20px;
    font-size: 12px;
  }

  &__content {
    padding: 18px;
  }

  &__title {
    margin: 0 0 10px;
    font-size: 19px;
  }

  &__description {
    min-height: 42px;
    color: var(--color-text-secondary);
    font-size: 14px;
    line-height: 1.5;
  }

  &__info {
    display: grid;
    gap: 10px;
    margin-top: 18px;

    div {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--color-text-secondary);
      font-size: 13px;
    }
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid var(--color-border);
  }

  &__price {
    font-size: 17px;
    font-weight: 700;
  }

  &__age {
    color: var(--color-text-secondary);
    font-size: 13px;
  }
  
  &__placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    color: var(--color-primary);
    background: linear-gradient(135deg, #eef2ff, #e0e7ff);
  }
}

</style>