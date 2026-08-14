package com.foody_delivery.delivery_api.auth.service;

import com.foody_delivery.delivery_api.auth.dto.LoginRequest;
import com.foody_delivery.delivery_api.auth.dto.LoginResponse;
import com.foody_delivery.delivery_api.auth.dto.RegisterRequest;
import com.foody_delivery.delivery_api.auth.dto.RegisterResponse;
import com.foody_delivery.delivery_api.shared.exception.BusinessException;
import com.foody_delivery.delivery_api.user.entity.User;
import com.foody_delivery.delivery_api.user.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService implements ServiceAdapter {
    private final UserRepository userRepository;
    private final AuthenticationManager authenticationManager;
    private final TokenService tokenService;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository,
                       AuthenticationManager authenticationManager,
                       TokenService tokenService,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.authenticationManager = authenticationManager;
        this.tokenService = tokenService;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public RegisterResponse register(RegisterRequest request) throws Exception {
        if (this.userRepository.existsByEmail(request.email())) {
            throw new BusinessException("O e-mail '" + request.email() + "' já está cadastrado no sistema.");
        }

        User newUser = User.builder()
                .name(request.name())
                .email(request.email())
                .password(passwordEncoder.encode(request.password()))
                .role(request.role())
                .build();

        this.userRepository.save(newUser);
        return new RegisterResponse(newUser.getName(), newUser.getEmail(), newUser.getRole());
    }

    @Override
    public LoginResponse login(LoginRequest request) throws Exception {
        // 1. O Spring Security tenta autenticar o e-mail e a senha informados
        var usernamePassword = new UsernamePasswordAuthenticationToken(request.email(), request.password());
        var auth = this.authenticationManager.authenticate(usernamePassword);

        // 2. Se autenticado com sucesso, recuperamos o usuário autenticado
        var user = (User) auth.getPrincipal();

        // 3. Geramos o token JWT de acesso
        String token = tokenService.generateToken(user);

        return new LoginResponse(user.getId(),user.getEmail(), token, user.getRole(), user.getName());
    }
}
