package com.foody_delivery.delivery_api.shared.config;

import com.foody_delivery.delivery_api.user.entity.User;
import com.foody_delivery.delivery_api.user.repository.UserRepository;
// Importe a sua classe de Entidade de Usuário aqui. Exemplo:
// import com.foody_delivery.delivery_api.user.entity.User;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        String emailTeste = "admin@foody.com";

        // Verifica se o usuário de teste já existe para não duplicar a cada reinício
        if (userRepository.findByEmail(emailTeste).isEmpty()) {

            // Instancie a sua entidade User. Ajuste os métodos/construtor conforme seu código.
            User testUser = new User();
            testUser.setName("Administrador Teste");
            testUser.setEmail(emailTeste);
            testUser.setRole("ADMIN");

            // Criptografa a senha "123456" usando o BCrypt do seu SecurityConfig
            testUser.setPassword(passwordEncoder.encode("123456"));

            // Se a sua entidade exigir Roles/Perfís, defina-os aqui também.

            userRepository.save(testUser);
            System.out.println("======> Usuário de teste criado com sucesso! <======");
            System.out.println("E-mail: " + emailTeste);
            System.out.println("Senha: 123456");
        } else {
            System.out.println("======> Usuário de teste já existe no banco de dados. <======");
        }
    }
}
