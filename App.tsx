import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import AppNavigation from './app/navigations/AppNavigation'
import { ContextProvider } from './app/context'

const App = () => {
  return (
    <NavigationContainer>
      <ContextProvider>
        <AppNavigation />
      </ContextProvider>
    </NavigationContainer>
  )
}

export default App