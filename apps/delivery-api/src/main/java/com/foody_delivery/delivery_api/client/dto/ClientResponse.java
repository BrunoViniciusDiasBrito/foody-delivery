package com.foody_delivery.delivery_api.client.dto;

public record ClientResponse(
        Long id,
        String clientCode,
        String name,
        AddressResponse address
) {
}
