package com.example.movie.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.movie.entity.Movie;
import com.example.movie.repository.MovieRepository;

@Service
public class MovieService {

    @Autowired
    private MovieRepository repo;

    public List<Movie> getAllMovies() {
        return repo.findAll();
    }

   public List<Movie> getByGenre(String genre) {
    return repo.findByGenreIgnoreCase(genre);
}
    public Movie save(Movie movie) {
        return repo.save(movie);
    }

    public void deleteMovie(Long id) {
    repo.deleteById(id);
}
public Movie updateMovie(Long id, Movie updatedMovie) {

    Movie existing = repo.findById(id).orElseThrow();

    existing.setTitle(updatedMovie.getTitle());
    existing.setGenre(updatedMovie.getGenre());
    existing.setLanguage(updatedMovie.getLanguage());
    existing.setCast(updatedMovie.getCast());
    existing.setDuration(updatedMovie.getDuration());
    existing.setDescription(updatedMovie.getDescription());
    existing.setRating(updatedMovie.getRating());
    existing.setImage(updatedMovie.getImage());

    return repo.save(existing);
}
}