<template>
  <header class="header">
    <div class="header__container">
      <RouterLink to="/" class="header__logo">
        <MapPin :size="24" />
        <span>City Leisure</span>
      </RouterLink>

      <nav class="header__nav">
        <RouterLink to="/">Главная</RouterLink>
        <RouterLink to="/events">Мероприятия</RouterLink>
      </nav>

      <button class="header__login">
        Войти
      </button>
    </div>
  </header>
</template>

<script>
    import { MapPin } from 'lucide-vue-next'
</script>

<style lang="scss" scoped>
.header {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);

  &__container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: var(--container-width);
    height: 76px;
    margin: 0 auto;
    padding: 0 20px;
  }

  &__logo {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--color-primary);
    font-size: 21px;
    font-weight: 700;
  }

  &__nav {
    display: flex;
    gap: 32px;

    a {
      color: var(--color-text-secondary);
      font-size: 14px;

      &.router-link-active {
        color: var(--color-primary);
      }
    }
  }

  &__login {
    padding: 10px 20px;
    color: #fff;
    background: var(--color-primary);
    border: 0;
    border-radius: var(--border-radius-md);
    transition: background 0.2s ease;

    &:hover {
      background: var(--color-primary-hover);
    }
  }
}

@media (max-width: 600px) {
  .header__nav {
    display: none;
  }
}
</style>