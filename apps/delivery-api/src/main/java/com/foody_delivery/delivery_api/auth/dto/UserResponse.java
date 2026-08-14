package com.foody_delivery.delivery_api.auth.dto;

import java.util.UUID;

public record UserResponse(
        UUID id,
        String name,
        String email
) {
}
