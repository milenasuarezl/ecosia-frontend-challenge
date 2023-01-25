import { describe, test, expect } from 'vitest'
import { render } from '@testing-library/vue'
import Home from '../../views/Home.vue'


describe('Home test view', () => {

  test('the user see the header properly ', () => {
    // Arrange
    const {getByTestId} = render(Home)
    const header = getByTestId('ecosia-logo')

    // Assert
    expect(header).toBeDefined()

  })
  
  test('the user see a message by default', () => {
    const {getAllByText, getByText} = render(Home)
    const defaultMessage = getAllByText('There are not Trees availables')

    expect(defaultMessage).toBeDefined()
  })
})
