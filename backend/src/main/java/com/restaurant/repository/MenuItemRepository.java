package com.restaurant.repository;

import com.restaurant.model.entity.MenuItem;
import com.restaurant.model.entity.Category;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByCategory(Category category);
    List<MenuItem> findByCategoryIdAndIsAvailableTrue(Long categoryId);
    List<MenuItem> findByIsAvailableTrue();
    Page<MenuItem> findByIsAvailableTrue(Pageable pageable);
    Page<MenuItem> findByCategoryIdAndIsAvailableTrue(Long categoryId, Pageable pageable);

    @Query("SELECT m FROM MenuItem m WHERE m.isAvailable = true AND " +
           "(LOWER(m.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(m.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<MenuItem> searchAvailableMenuItems(@Param("keyword") String keyword, Pageable pageable);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.menuItem.id = :menuItemId")
    Double getAverageRating(@Param("menuItemId") Long menuItemId);
}
