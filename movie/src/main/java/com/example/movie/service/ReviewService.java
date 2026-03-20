package com.example.movie.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.movie.entity.Review;
import com.example.movie.repository.ReviewRepository;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository repo;

    public List<Review> getReviews(Long movieId) {
        return repo.findByMovieId(movieId);
    }

    public Review addReview(Review review) {
        return repo.save(review);
    }

    public void deleteReview(Long id) {
        repo.deleteById(id);
    }

    public Review getById(Long id) {
    return repo.findById(id).orElseThrow();
}
}