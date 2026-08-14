package com.foody_delivery.delivery_api.auth.security;

import com.foody_delivery.delivery_api.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;

import org.jspecify.annotations.NonNull;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;

import org.springframework.security.core.userdetails.UsernameNotFoundException;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UserRepository repository;

    @Override
    public UserDetails loadUserByUsername(@NonNull String email)
            throws UsernameNotFoundException {

        return repository

                .findByEmail(email)

                .orElseThrow(() ->

                        new UsernameNotFoundException(

                                "Usuário não encontrado."

                        )

                );

    }

}