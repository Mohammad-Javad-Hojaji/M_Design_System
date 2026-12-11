import { Route, Routes } from 'react-router-dom'
import Button from './components/ui/Button';

function App() {
  document.documentElement.setAttribute("data-theme", "light")
  return (
    <div>
      <Button Buttonsize='lg' variant='light' className='m-10'>
        Click Me
      </Button>
      <Button Buttonsize='lg'  variant='danger'>
        Click Me
      </Button>
      <Button Buttonsize='lg' variant='dark'>
        Click Me
      </Button>
      <Button Buttonsize='lg' variant='primary'>
        Click Me
      </Button>
      <Button Buttonsize='lg' variant='secondary'>
        Click Me
      </Button>
      <Button Buttonsize='lg' variant='success'>
        Click Me
      </Button>
      <Button Buttonsize='sm' variant='warning'>
        Click Me
      </Button>
      <Button Buttonsize='md' disabled >Disabled</Button>
    </div>
  );
}


export default App
