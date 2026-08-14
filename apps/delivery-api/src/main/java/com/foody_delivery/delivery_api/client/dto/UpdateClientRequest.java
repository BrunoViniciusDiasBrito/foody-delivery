package com.foody_delivery.delivery_api.client.dto;

import com.foody_delivery.delivery_api.client.entity.Address;

public record UpdateClientRequest(
        String name,
        Address address
) {
}
