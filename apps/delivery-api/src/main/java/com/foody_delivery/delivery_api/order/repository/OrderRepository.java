package com.foody_delivery.delivery_api.order.repository;

import com.foody_delivery.delivery_api.order.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, String> {
    Optional<Order> findByOrderNumber(String orderNumber);

    List<Order> findByClientId(Long clientId);
}
