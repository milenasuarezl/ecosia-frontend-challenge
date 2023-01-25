# Ecosia-frontend-challenge

This project was developed using VueJS 3, using their Vue cli template(see the Vue 3 official documentation) with Composition API. The choice was a motivation to refresh my knowledge of VueJS key concepts and Learn Composition API. 

The solution is accessible by keyboard and has in mind web semantic order like headings, HTMl5 tags, tab index, typography, contrast ratio colors, text alternatives for images. I chose the v-if directive to not show the elements in the DOM.  

I decided to go with vanilla CSS, the first mobile approach, and BEM (Block-Element-Modifier) naming conventions for the styles. Also, I used CSS custom properties and style scoped for the components in order to keep the isolated styles.

The project setup is described below. 

## Caveats / Improvements
- There is an open way to add composable to fecth the data.

- In terms to improve the quality I'd like to add more unit/components meaningful tests. However, I found the way to use the testing library in vueJS was quite different from in ReactJS. 

What testing I'd like to add:
 - Hiden content with the Hide button action
 - Testing the TreeList and TreeCard components when there are edge cases ex. When there is an empty array or a missed property in a tree as props. 

Consider that according to the time, I covered most of the requirements thinking on quality and scalability (which can be extended in the future). 

### Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production   

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
