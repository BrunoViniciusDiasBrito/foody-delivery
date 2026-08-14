package com.foody_delivery.delivery_api.order.dto;

import com.foody_delivery.delivery_api.order.entity.OrderStatus;

public record UpdateOrderStatusRequest(
        OrderStatus status
) {
}
