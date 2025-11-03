import React from 'react'
import Child1 from './assets/Components/Child1'
import Photo from './assets/images/photo.avif';
import Khan from './assets/Images/khan.avif'
const App = () => {
  return (
    <div className='bigbox'>
     <div><Child1 h = "i am not mama" p = "i am not faraz" img = {Photo} /></div> 
     <div><Child1 h = "i am not wahab" p = "i am not khan" img = {Khan} /></div> 
    <div> <Child1 h = "i am not lala" p = "i am not lalal" img = {Photo} /></div> 
    </div>
  )
}

export default App
