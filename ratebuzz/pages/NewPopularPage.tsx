import React from 'react';
import { ALL_MOVIES } from '../constants';
import MovieCarousel from '../components/MovieCarousel';
import { Movie } from '../types';

const NewPopularPage: React.FC = () => {
    // Create static lists from dummy data
    const popularMovies = [...ALL_MOVIES].sort((a, b) => b.rating - a.rating).slice(0, 10);
    const newMovies = [...ALL_MOVIES].sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 10);

    return (
        <div className="pt-24 pb-12 min-h-screen">
            <h1 className="text-3xl md:text-4xl font-bold mb-8 px-4 sm:px-8 md:px-16">Baru & Populer</h1>
            <MovieCarousel title="Paling Populer" movies={popularMovies} />
            <MovieCarousel title="Rilisan Terbaru" movies={newMovies} />
        </div>
    );
};

export default NewPopularPage;