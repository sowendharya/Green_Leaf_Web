package com.restaurant.service;

import com.restaurant.dto.ReviewRequest;
import com.restaurant.model.entity.Review;
import com.restaurant.model.entity.MenuItem;
import com.restaurant.model.entity.User;
import com.restaurant.repository.ReviewRepository;
import com.restaurant.repository.MenuItemRepository;
import com.restaurant.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private UserRepository userRepository;

    public Review createReview(ReviewRequest reviewRequest) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        MenuItem menuItem = menuItemRepository.findById(reviewRequest.getMenuItemId())
                .orElseThrow(() -> new RuntimeException("Menu item not found: " + reviewRequest.getMenuItemId()));

        // Check if user has already reviewed this item
        if (reviewRepository.findByUserAndMenuItem(user, menuItem).isPresent()) {
            throw new RuntimeException("You have already reviewed this menu item");
        }

        Review review = new Review();
        review.setUser(user);
        review.setMenuItem(menuItem);
        review.setRating(reviewRequest.getRating());
        review.setComment(reviewRequest.getComment());

        return reviewRepository.save(review);
    }

    public List<Review> getReviewsForMenuItem(Long menuItemId) {
        MenuItem menuItem = menuItemRepository.findById(menuItemId)
                .orElseThrow(() -> new RuntimeException("Menu item not found: " + menuItemId));

        return reviewRepository.findByMenuItemOrderByCreatedAtDesc(menuItem);
    }

    public List<Review> getUserReviews() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        return reviewRepository.findByUserOrderByCreatedAtDesc(user);
    }

    public Review updateReview(Long reviewId, ReviewRequest reviewRequest) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found: " + reviewId));

        // Check if the current user owns this review
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        if (!review.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("You can only update your own reviews");
        }

        review.setRating(reviewRequest.getRating());
        review.setComment(reviewRequest.getComment());

        return reviewRepository.save(review);
    }

    public void deleteReview(Long reviewId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found: " + reviewId));

        // Check if the current user owns this review or is an admin
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        if (!review.getUser().getId().equals(currentUser.getId()) &&
            !currentUser.getRole().equals(User.Role.ADMIN)) {
            throw new RuntimeException("You can only delete your own reviews");
        }

        reviewRepository.delete(review);
    }

    public Double getAverageRating(Long menuItemId) {
        return reviewRepository.getAverageRatingByMenuItemId(menuItemId);
    }

    public Long getReviewCount(Long menuItemId) {
        return reviewRepository.getReviewCountByMenuItemId(menuItemId);
    }
}
