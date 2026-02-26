import './App.css'
import { MovieCard } from './MovieCard'
import { MOVIES } from './movies.data'
import { useState } from 'react'
import { useDebounce } from './hooks/useDebounce'
import { useTheme } from './hooks/useTheme'

function App() {
  const { theme, toggleTheme } = useTheme()  
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearchTerm = useDebounce(searchTerm, 400)
  const movies = MOVIES.filter(movie => movie.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()))

  return (
    <div className="h-full w-full px-6 py-5" >
      <header className="mb-10 flex items-center justify-between">
        <img className='h-30 pb-8 w-auto' src="logo.jpg" alt="Netflix Logo" />
        <div className="flex gap-2">
          <input 
            type='search' 
            style={{
              backgroundColor: theme === 'dark' ? '#1f2937' : '#fff',
              color: theme === 'dark' ? '#fff' : '#000',
              borderColor: theme === 'dark' ? '#4b5563' : '#d1d5db'
            }}
            className="border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-600"
            value={searchTerm} 
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search movies..." 
          />
          <button 
            onClick={toggleTheme} 
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md"
          >
            {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      </header>

      <main className='flex gap-6'>
        {movies.length ? movies.map(movie => (
          <MovieCard key={movie.name} {...movie} />
        )) : <p className='text-gray-500 dark:text-gray-400'>No movies found.</p>}
      </main>
    </div> 
  )
}

export default App