<script setup>
import TreeCard from './TreeCard.vue';

const props = defineProps({
  trees: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <ul aria-labelledby="Trees list summary" class="tree-list">
    <li v-for="tree in trees" :key="tree.name">
     <TreeCard :tree="tree" />
    </li>
  </ul>
</template>

<style scoped>
 .tree-list {
    display: flex;
    flex-direction: row;
    justify-content: center;
    flex-wrap: wrap;
    list-style: none;
    margin: 0;
    padding: 0;
 }

 .tree-list > * {
    flex: 0 1 20em;
 }

</style>
