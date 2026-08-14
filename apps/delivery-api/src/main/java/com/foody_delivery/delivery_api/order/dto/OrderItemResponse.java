package com.foody_delivery.delivery_api.order.dto;

public record OrderItemResponse(
        String name,
        String size,
        Integer quantity
) {
}
