package com.restaurant.controller;

import com.restaurant.dto.MenuItemRequest;
import com.restaurant.model.entity.MenuItem;
import com.restaurant.service.MenuItemService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/menu")
@CrossOrigin(origins = "*", maxAge = 3600)
public class MenuController {

    @Autowired
    private MenuItemService menuItemService;

    @GetMapping
    public ResponseEntity<Page<MenuItem>> getAllMenuItems(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String search) {

        Pageable pageable = PageRequest.of(page, size);
        Page<MenuItem> menuItems;

        if (search != null && !search.trim().isEmpty()) {
            menuItems = menuItemService.searchMenuItems(search, pageable);
        } else if (categoryId != null) {
            menuItems = menuItemService.getMenuItemsByCategory(categoryId, pageable);
        } else {
            menuItems = menuItemService.getAllMenuItems(pageable);
        }

        return ResponseEntity.ok(menuItems);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MenuItem> getMenuItemById(@PathVariable Long id) {
        MenuItem menuItem = menuItemService.getMenuItemById(id);
        return ResponseEntity.ok(menuItem);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MenuItem> createMenuItem(@Valid @RequestBody MenuItemRequest request) {
        MenuItem menuItem = menuItemService.createMenuItem(request);
        return ResponseEntity.ok(menuItem);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MenuItem> updateMenuItem(@PathVariable Long id,
                                                  @Valid @RequestBody MenuItemRequest request) {
        MenuItem menuItem = menuItemService.updateMenuItem(id, request);
        return ResponseEntity.ok(menuItem);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteMenuItem(@PathVariable Long id) {
        menuItemService.deleteMenuItem(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/rating")
    public ResponseEntity<Double> getAverageRating(@PathVariable Long id) {
        Double rating = menuItemService.getAverageRating(id);
        return ResponseEntity.ok(rating != null ? rating : 0.0);
    }
}
