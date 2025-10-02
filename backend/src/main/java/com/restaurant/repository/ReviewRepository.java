package com.restaurant.repository;

import com.restaurant.model.entity.Review;
import com.restaurant.model.entity.User;
import com.restaurant.model.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByMenuItemOrderByCreatedAtDesc(MenuItem menuItem);
    List<Review> findByUserOrderByCreatedAtDesc(User user);
    Optional<Review> findByUserAndMenuItem(User user, MenuItem menuItem);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.menuItem.id = :menuItemId")
    Double getAverageRatingByMenuItemId(@Param("menuItemId") Long menuItemId);

    @Query("SELECT COUNT(r) FROM Review r WHERE r.menuItem.id = :menuItemId")
    Long getReviewCountByMenuItemId(@Param("menuItemId") Long menuItemId);
}
