import { useState } from 'react'
import './App.css'
import { MovieCard } from './MovieCard'
import { MOVIES } from './movies.data'

function App() {
  return (
    <div className="h-full w-full bg-black text-white px-6 py-5">
      <header className="mb-10 flex items-center">
        <img className='h-30 pb-8 w-auto' src="logo.jpg" alt="Netflix Logo" />
      </header>

      <main className='flex gap-6'>
        {MOVIES.map(movie => (
          <MovieCard {...movie} />
  ))}
</main>
    </div> 
  )
}

export default App