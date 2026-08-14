package com.foody_delivery.delivery_api.shared.mapper;

import com.foody_delivery.delivery_api.order.dto.*;
import com.foody_delivery.delivery_api.order.entity.Order;
import com.foody_delivery.delivery_api.order.entity.OrderStatus;

import java.util.Arrays;
import java.util.List;

public class OrderMapper {

    private OrderMapper(){}

    public static OrderResponse toResponse(Order order){

        List<OrderItemResponse> items = order.getItems()

                .stream()

                .map(item -> new OrderItemResponse(

                        item.getName(),

                        item.getSize(),

                        item.getQuantity()

                ))

                .toList();

        List<String> previous = Arrays.stream(OrderStatus.values())

                .takeWhile(status -> status != order.getStatus())

                .map(Enum::name)

                .toList();

        return new OrderResponse(

                order.getOrderNumber(),

                order.getClient().getClientCode(),

                order.getClient().getName(),

                new OrderStatusResponse(

                        order.getStatus().name(),

                        previous

                ),

                items,

                order.getCreatedAt(),

                order.getUpdatedAt()

        );

    }

}