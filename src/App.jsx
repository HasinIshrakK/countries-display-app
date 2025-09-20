import { Suspense } from 'react';
import './App.css'
import Countries from './Components/Countries/countries'


const countriesPromise = fetch("https://openapi.programming-hero.com/api/all")
  .then(res => res.json());


function App() {

  return (
    <>
      <div>
        <h1>
          Countries
        </h1>
        <Suspense fallback={<p>Loading</p>}>
          <Countries countriesPromise = {countriesPromise}></Countries>
        </Suspense>
      </div>
    </>
  )
}

export default App
