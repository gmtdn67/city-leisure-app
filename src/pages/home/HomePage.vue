<template>
    <main class="home-page">
        <h1>City Leisure - афиша твоего города</h1>
        <p>Лучшие меропрития в твоем городе</p>
    </main>
</template>

<script>
    export default {
        
    }
</script>

<style lang="scss" scoped>
    .home-page {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        text-align: center;
    }

    h1 {
        font-size: 3rem;
        margin-bottom: 1rem;
    }

    p {
        margin-top: 16px;
        font-size: 18px;
    }
</style>