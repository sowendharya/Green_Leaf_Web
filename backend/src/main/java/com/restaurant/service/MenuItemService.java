package com.restaurant.service;

import com.restaurant.dto.MenuItemRequest;
import com.restaurant.model.entity.MenuItem;
import com.restaurant.model.entity.Category;
import com.restaurant.repository.MenuItemRepository;
import com.restaurant.repository.CategoryRepository;
import com.restaurant.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuItemService {

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ReviewRepository reviewRepository;

    public Page<MenuItem> getAllMenuItems(Pageable pageable) {
        return menuItemRepository.findByIsAvailableTrue(pageable);
    }

    public Page<MenuItem> getMenuItemsByCategory(Long categoryId, Pageable pageable) {
        return menuItemRepository.findByCategoryIdAndIsAvailableTrue(categoryId, pageable);
    }

    public Page<MenuItem> searchMenuItems(String keyword, Pageable pageable) {
        return menuItemRepository.searchAvailableMenuItems(keyword, pageable);
    }

    public MenuItem getMenuItemById(Long id) {
        return menuItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Menu item not found with id: " + id));
    }

    public MenuItem createMenuItem(MenuItemRequest request) {
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + request.getCategoryId()));

        MenuItem menuItem = new MenuItem();
        menuItem.setName(request.getName());
        menuItem.setDescription(request.getDescription());
        menuItem.setPrice(request.getPrice());
        menuItem.setImageUrl(request.getImageUrl());
        menuItem.setCategory(category);
        menuItem.setIsAvailable(request.getIsAvailable());

        return menuItemRepository.save(menuItem);
    }

    public MenuItem updateMenuItem(Long id, MenuItemRequest request) {
        MenuItem menuItem = getMenuItemById(id);
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + request.getCategoryId()));

        menuItem.setName(request.getName());
        menuItem.setDescription(request.getDescription());
        menuItem.setPrice(request.getPrice());
        menuItem.setImageUrl(request.getImageUrl());
        menuItem.setCategory(category);
        menuItem.setIsAvailable(request.getIsAvailable());

        return menuItemRepository.save(menuItem);
    }

    public void deleteMenuItem(Long id) {
        MenuItem menuItem = getMenuItemById(id);
        menuItemRepository.delete(menuItem);
    }

    public Double getAverageRating(Long menuItemId) {
        return reviewRepository.getAverageRatingByMenuItemId(menuItemId);
    }
}
