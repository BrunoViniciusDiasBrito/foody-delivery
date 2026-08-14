package com.foody_delivery.delivery_api.order.dto;

import java.util.List;

public record CreateOrderRequest(
        String clientCode,
        List<OrderItemRequest> items
) {
}
