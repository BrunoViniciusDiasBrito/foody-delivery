package com.foody_delivery.delivery_api.client.dto;

public record AddressRequest(
        String street,
        Integer number,
        String city,
        String state,
        String country,
        String zipCode
) {
}
