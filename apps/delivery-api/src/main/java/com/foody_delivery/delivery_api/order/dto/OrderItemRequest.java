package com.foody_delivery.delivery_api.order.dto;

public record OrderItemRequest(
        String name,
        String size,
        Integer quantity
) {
}
