package com.restaurant.dto;

import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {

    private List<OrderItemRequest> orderItems;
    private String address;

    @Data
    public static class OrderItemRequest {
        private Long menuItemId;
        private Integer quantity;
    }
}
