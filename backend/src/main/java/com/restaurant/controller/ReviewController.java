package com.restaurant.controller;

import com.restaurant.dto.ReviewRequest;
import com.restaurant.model.entity.Review;
import com.restaurant.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/reviews")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @PostMapping
    public ResponseEntity<Review> createReview(@Valid @RequestBody ReviewRequest reviewRequest) {
        try {
            Review review = reviewService.createReview(reviewRequest);
            return ResponseEntity.ok(review);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/menu-item/{menuItemId}")
    public ResponseEntity<List<Review>> getReviewsForMenuItem(@PathVariable Long menuItemId) {
        List<Review> reviews = reviewService.getReviewsForMenuItem(menuItemId);
        return ResponseEntity.ok(reviews);
    }

    @GetMapping("/my")
    public ResponseEntity<List<Review>> getUserReviews() {
        List<Review> reviews = reviewService.getUserReviews();
        return ResponseEntity.ok(reviews);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Review> updateReview(@PathVariable Long id,
                                              @Valid @RequestBody ReviewRequest reviewRequest) {
        try {
            Review review = reviewService.updateReview(id, reviewRequest);
            return ResponseEntity.ok(review);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReview(@PathVariable Long id) {
        try {
            reviewService.deleteReview(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/menu-item/{menuItemId}/stats")
    public ResponseEntity<ReviewStats> getReviewStats(@PathVariable Long menuItemId) {
        Double avgRating = reviewService.getAverageRating(menuItemId);
        Long reviewCount = reviewService.getReviewCount(menuItemId);

        return ResponseEntity.ok(new ReviewStats(
            avgRating != null ? avgRating : 0.0,
            reviewCount != null ? reviewCount : 0L
        ));
    }

    public static class ReviewStats {
        public double averageRating;
        public long totalReviews;

        public ReviewStats(double averageRating, long totalReviews) {
            this.averageRating = averageRating;
            this.totalReviews = totalReviews;
        }
    }
}
