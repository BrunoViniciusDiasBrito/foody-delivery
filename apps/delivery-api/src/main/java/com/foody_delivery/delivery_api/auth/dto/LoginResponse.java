package com.foody_delivery.delivery_api.auth.dto;

public record LoginRequest(
        String email,
        String password
) {
}
