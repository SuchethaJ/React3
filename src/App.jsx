import React from 'react'
import FocusInput from './components/FocusInput'
import RenderCounter from './components/RenderCounter'
import ClickOutsideDetector from './components/ClickOutsideDetector'
import ScrollToSection from './components/ScrollToSection'
import TimerComponent from './components/TimerComponent'
import CounterReducer from './components/CounterReducer'
import LoginFormReducer from './components/LoginFormReducer'
import ShoppingCartReducer from './components/ShoppingCartReducer'
import TodoListReducer from './components/TodoListReducer'
import FormStateManager from './components/FormStateManager'

function App() {
  return (
    <div>
       <FocusInput/>
        <RenderCounter/>
        <ClickOutsideDetector/>
        <ScrollToSection/>
        <TimerComponent/>
        <CounterReducer/>
        <LoginFormReducer/>
        <ShoppingCartReducer/>
        <TodoListReducer />
        <FormStateManager />
    </div>
  )
}

export default App