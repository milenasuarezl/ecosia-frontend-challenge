<script setup>
import { ref } from 'vue';
import Header from '../components/Header.vue'
import TreeList from '../components/TreeList.vue';

const URL = "https://s3.eu-central-1.amazonaws.com/ecosia-frontend-developer/trees.json";

const trees = ref([])
const error = ref(null)
const loading = ref(true)

const getTrees = async() => {
  try {
    let data = await fetch(URL)

    if (!data.ok) {
      throw Error('something went wrong fetching the data')
    }

    data = await data.json()
    trees.value = data.trees
    
  } catch(err) {
    error.value = err.message
  } finally {
    loading.value = false

    if(!trees.value.length) {
      error.value = 'There are not Trees availables'
    }
  }
}

getTrees()
</script>

<template>
  <Header />
  <main>
    <section class="home__section" v-if="loading">
      <p>Loading...</p>
    </section>
    <section class="home__section" v-if="error">
      <p>{{ error }}</p>
    </section>
    <TreeList v-if="!loading" :trees="trees" />
  </main>
</template>

<style scoped>
  .home__section {
    display: flex;
    place-content: center;
  }
</style>
