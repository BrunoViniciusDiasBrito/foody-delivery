package com.foody_delivery.delivery_api.auth.dto;

public record RegisterRequest(
        String name,
        String email,
        String password,
        String role
) {
}
