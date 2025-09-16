import { useState } from 'react'
import { AppProvider } from './context/AppContext'

// Importe a versão que deseja testar
// import App from './versions/01-css-global/App'
// import App from './versions/02-css-modules/App'
// import App from './versions/03-tailwind/App'
import App from './versions/04-styled-components/App'

function MainApp() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  )
}

export default MainApp