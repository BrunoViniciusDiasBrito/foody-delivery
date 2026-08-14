package com.foody_delivery.delivery_api.auth.dto;

public record RegisterResponse(
        String name,
        String email,
        String role
) {
}
