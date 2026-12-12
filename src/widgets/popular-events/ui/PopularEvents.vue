<template>
  <section class="popular-events">
    <div class="popular-events__heading">
      <div>
        <h2>Популярные мероприятия</h2>
        <p>Интересные события, которые стоит посетить</p>
      </div>

      <RouterLink to="/events">
        Все мероприятия →
      </RouterLink>
    </div>

    <div class="popular-events__grid">
      <EventCard
        v-for="event in mockEvents"
        :key="event.id"
        :event="event"
      />
    </div>
  </section>
</template>

<script>
    import EventCard from '@/entities/event/ui/EventCard.vue';
    import { mockEvents } from '@/entities/event/model/mockEvents';
</script>

<style scoped lang="scss">
.popular-events {
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 60px 20px;

  &__heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 28px;

    h2 {
      margin: 0 0 8px;
      font-size: 28px;
    }

    p {
      margin: 0;
      color: var(--color-text-secondary);
    }

    a {
      color: var(--color-primary);
      font-size: 14px;
    }
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
}

@media (max-width: 900px) {
  .popular-events__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .popular-events__grid {
    grid-template-columns: 1fr;
  }

  .popular-events__heading {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>