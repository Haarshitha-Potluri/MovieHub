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

import com.example.movie.entity.Review;
import com.example.movie.service.ReviewService;

@RestController
@CrossOrigin("*")
@RequestMapping("/reviews")
public class ReviewController {

    @Autowired
    private ReviewService service;

    @GetMapping("/{movieId}")
    public List<Review> getReviews(@PathVariable Long movieId) {
        return service.getReviews(movieId);
    }

    @PostMapping
    public Review addReview(@RequestBody Review review) {
        return service.addReview(review);
    }

    @DeleteMapping("/{id}")
    public void deleteReview(@PathVariable Long id) {
        service.deleteReview(id);
    }

    @PutMapping("/{id}")
public Review updateReview(@PathVariable Long id, @RequestBody Review review) {
    Review existing = service.getById(id);

    existing.setReviewText(review.getReviewText());
    existing.setRating(review.getRating());

    return service.addReview(existing);
}
}