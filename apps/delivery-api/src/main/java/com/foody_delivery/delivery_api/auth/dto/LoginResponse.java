package com.foody_delivery.delivery_api.auth.dto;

import java.util.UUID;

public record LoginResponse(
        UUID id,
        String email,
        String token,
        String role,
        String name
) {
}
