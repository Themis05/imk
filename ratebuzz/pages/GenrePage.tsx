import React, { useState } from 'react';
import { GENRES, ALL_MOVIES } from '../constants';
import MovieCard from '../components/MovieCard';
import { Movie } from '../types';

const GenrePage: React.FC = () => {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);

  const handleGenreSelect = (genre: string) => {
    setSelectedGenre(genre);
    const moviesByGenre = ALL_MOVIES.filter(movie => movie.genre.includes(genre));
    setMovies(moviesByGenre);
  }
  
  const clearSelection = () => {
    setSelectedGenre(null);
    setMovies([]);
  }

  return (
    <div className="container mx-auto px-4 sm:px-8 md:px-16 pt-24 pb-12 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Jelajahi Berdasarkan Genre</h1>
      
      <div className="flex flex-wrap gap-3 mb-8">
        {GENRES.map(genre => (
          <button
            key={genre}
            onClick={() => handleGenreSelect(genre)}
            className={`px-4 py-2 rounded-full font-semibold transition-colors ${
              selectedGenre === genre
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
            }`}
          >
            {genre}
          </button>
        ))}
        {selectedGenre && (
           <button
            onClick={clearSelection}
            className="px-4 py-2 rounded-full font-semibold bg-slate-800 hover:bg-slate-700 text-slate-400"
          >
            &times; Clear
          </button>
        )}
      </div>

      {selectedGenre ? (
        movies.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-4">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-center py-10">
            Tidak ada film yang ditemukan untuk genre "{selectedGenre}".
          </p>
        )
      ) : (
        <p className="text-slate-400 text-center py-10">
          Pilih genre di atas untuk mulai menjelajah.
        </p>
      )}
    </div>
  );
};

export default GenrePage;