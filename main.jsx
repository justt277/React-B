import { StrictMode } from 'react'
import App from './App'
import Counter from '../pages/counter'
import Wellcome from '../pages/class'
import {createRoot} from 'react-dom/client'


createRoot(document.getElementById('root')).render(
    <StrictMode>
      {/* <App/> */}
      <Counter />
      <Wellcome name = "justice" />
    </StrictMode>
)