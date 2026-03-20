package com.example.movie.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.movie.entity.Movie;

public interface MovieRepository extends JpaRepository<Movie, Long> {
    List<Movie> findByGenreIgnoreCase(String genre);
}