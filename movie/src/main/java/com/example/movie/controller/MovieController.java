package com.example.movie.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.movie.entity.Movie;
import com.example.movie.service.MovieService;

@RestController
@CrossOrigin("*")
@RequestMapping("/movies")
public class MovieController {

    @Autowired
    private MovieService service;

    @GetMapping
    public List<Movie> getAll() {
        return service.getAllMovies();
    }

    @GetMapping("/genre/{genre}")
    public List<Movie> getByGenre(@PathVariable String genre) {
        return service.getByGenre(genre);
    }

    @PostMapping
    public Movie addMovie(@RequestBody Movie movie) {
        return service.save(movie);
    }

    @DeleteMapping("/{id}")
public void deleteMovie(@PathVariable Long id) {
    service.deleteMovie(id);
}

@PutMapping("/{id}")
public Movie updateMovie(@PathVariable Long id, @RequestBody Movie movie) {
    return service.updateMovie(id, movie);
}
}