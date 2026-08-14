package com.foody_delivery.delivery_api.client.dto;

import com.foody_delivery.delivery_api.client.entity.Address;

public record CreateClientRequest(
        String name,
        String clientCode,
        Address address
) {
}
