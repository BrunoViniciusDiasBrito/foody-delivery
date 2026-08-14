package com.foody_delivery.delivery_api.client.dto;

public record AddressResponse(
        String street,

        Integer number,

        String neighborhood,

        String city,

        String state,

        String country,

        String zipCode
) {
}
