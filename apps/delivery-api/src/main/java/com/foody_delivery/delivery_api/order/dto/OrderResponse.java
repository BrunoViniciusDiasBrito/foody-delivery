package com.foody_delivery.delivery_api.order.dto;

import com.foody_delivery.delivery_api.order.entity.OrderItem;
import com.foody_delivery.delivery_api.order.entity.OrderStatus;

import java.time.LocalDateTime;
import java.util.Date;
import java.util.List;

public record OrderResponse(
        String orderNumber,
        String clientCode,
        String name,
        OrderStatusResponse status,
        List<OrderItemResponse> items,
        LocalDateTime createdAt,
        LocalDateTime updateAt
) {
}
