import React from 'react';
import { Movie } from '../types';
import MovieCard from '../components/MovieCard';
import { ALL_MOVIES } from '../constants';

const AllMoviesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-8 md:px-16 pt-24 pb-12 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">All Movies</h1>
      {ALL_MOVIES.length > 0 ? (
        <div className="flex flex-wrap justify-center gap-4">
          {ALL_MOVIES.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-xl text-slate-400">No movies found.</p>
        </div>
      )}
    </div>
  );
};

export default AllMoviesPage;