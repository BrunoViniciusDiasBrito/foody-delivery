package com.foody_delivery.delivery_api.shared.exception;

import java.time.LocalDateTime;
import java.util.List;

public record ErrorMessage(
        int status,
        String error,
        String message,
        LocalDateTime timestamp,
        List<String> details
) {
    // Construtor compacto alternativo para mensagens simples
    public ErrorMessage(int status, String error, String message) {
        this(status, error, message, LocalDateTime.now(), List.of()); // Corrigido para chamar o construtor correto
    }
}
