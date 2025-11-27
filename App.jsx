import Greeting from "./components/Greeting"
import Counter from "./components/Counter"


function App(){

  return(
    <>
      <h1 className="changeColor">This is my first React component</h1>
      <h2 className="changeBg">React component</h2>
      <h3 style={{color:'blueviolet',padding:'20px',fontSize:'40px'}}>Single Page Architecture</h3>

      
      <Greeting text="Good morning"/>
      <Greeting text="Good afternoon"/>
      <Greeting text="Good evening"/>
      <Greeting text="Good night"/>
      <Counter />
      <h1 class="text-3xl font-bold underline">    Hello world!  </h1>
    </>

  )
}


export default App