package com.foody_delivery.delivery_api.auth.service;

import com.foody_delivery.delivery_api.auth.dto.LoginRequest;
import com.foody_delivery.delivery_api.auth.dto.LoginResponse;
import com.foody_delivery.delivery_api.auth.dto.RegisterRequest;
import com.foody_delivery.delivery_api.auth.dto.RegisterResponse;

public interface ServiceAdapter {
    RegisterResponse register(RegisterRequest user) throws Exception;

    LoginResponse login(LoginRequest user) throws Exception;
}
