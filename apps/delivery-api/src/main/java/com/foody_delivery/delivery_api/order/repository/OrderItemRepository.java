package com.foody_delivery.delivery_api.order.repository;

import com.foody_delivery.delivery_api.order.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}