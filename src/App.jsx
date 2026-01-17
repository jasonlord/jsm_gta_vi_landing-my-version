import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <main>
      <div>
        <h1 className='text-3xl text-indigo-500'>Hello World</h1>
      </div>
    </main>
  )
}

export default App