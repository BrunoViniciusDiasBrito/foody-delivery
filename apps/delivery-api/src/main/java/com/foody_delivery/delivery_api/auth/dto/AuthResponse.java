package com.foody_delivery.delivery_api.auth.dto;

public record AuthResponse(
        String token,
        String type
) {
}
