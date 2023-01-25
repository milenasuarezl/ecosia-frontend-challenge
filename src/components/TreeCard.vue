<script setup>
import { ref} from 'vue';

const SHOW_LABEL = 'Show Image'
const HIDE_LABEL = 'Hide Image'

const props = defineProps({
    tree: {
        type: Object,
        required: true
    },
})

const { name, species_name, image } = props.tree
const buttonLabel = ref(SHOW_LABEL)
const displayContent = ref(false)

const toggleContent = () => {
    displayContent.value = !displayContent.value
    buttonLabel.value = buttonLabel.value === SHOW_LABEL ? HIDE_LABEL : SHOW_LABEL
}

</script>
 
<template>
  <article tabindex="0" class="tree-card reorder">
    <h1>{{ name }}</h1>
    <h2 v-if="displayContent"><em>{{ species_name }}</em></h2>
    <img class="tree-card__img" v-if="displayContent" :src="image" :alt="`An image of ${name}`" />
    <button class="tree-card__button" @click="toggleContent()">{{ buttonLabel }}</button>
  </article>
</template>

<style scoped>

  h1 {
    font-weight: bold;
  }
 
 .tree-card {
    display: flex;
    flex-direction: column;
    place-items: center;
    margin: 0.75em;
    padding: 0.75em;
    border: 2px var(--color-border-card) solid;
  }

  .tree-card:focus-visible {
    outline: 2px solid var(--color-brand-primary);
  }

 .tree-card__button {
    border-radius: 0.5rem;
    padding: 0.5em 1em;
    font-size: 1rem;
    margin: 1em;
    background-color: var(--color-background-button);
    color: var(--color-button);
    font-weight: bold;
    cursor: pointer;
 }

 .tree-card__button:focus-visible {
    outline: 2px solid var(--color-focus-button);
    border-radius: 0.3rem;
 }

 .tree-card__img {
    width: 20em;
    margin: 2em;
 }

</style>
