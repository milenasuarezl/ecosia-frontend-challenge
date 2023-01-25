import { describe, expect, test } from 'vitest'
import { fireEvent, render } from '@testing-library/vue'
import TreeCard from '../../components/TreeCard.vue'

describe('Tree card component', async () => {
  test('the user can show the tree content', async () => {
    // Arrange
      const tree = {
        name: "Baobab",
        species_name: "Adansonia",
        image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Baobab_Adansonia_digitata.jpg"
      }

      const {getByAltText, getByText, getByRole} = render(TreeCard, { props: { tree } })
      const showButton = getByRole('button', {name: /Show Image/i})

      // Act
      await fireEvent.click(showButton)

      // Assert 
      const hideButton = getByRole('button', {name: /Hide Image/i})
      const img = getByAltText(/An image of.*? /i)

      expect(getByText('Adansonia')).toBeDefined()
      expect(img).toBeDefined()
      expect(hideButton).toBeDefined()
  })
})
