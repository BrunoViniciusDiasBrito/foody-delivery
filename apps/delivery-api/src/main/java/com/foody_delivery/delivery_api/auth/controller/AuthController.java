package com.foody_delivery.delivery_api.auth.controller;

import com.foody_delivery.delivery_api.auth.dto.LoginRequest;
import com.foody_delivery.delivery_api.auth.dto.LoginResponse;
import com.foody_delivery.delivery_api.auth.dto.RegisterRequest;
import com.foody_delivery.delivery_api.auth.dto.RegisterResponse;
import com.foody_delivery.delivery_api.auth.service.ServiceAdapter;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5173", allowedHeaders = "*")
public class AuthController {
    private final ServiceAdapter authService;

    public AuthController(ServiceAdapter authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(@RequestBody RegisterRequest request) throws Exception {
        return ResponseEntity.ok(this.authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) throws Exception {
        return ResponseEntity.ok(this.authService.login(request));
    }
}
