package com.example.movie.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.movie.entity.User;
import com.example.movie.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository repo;

    public User signup(User user) {
        return repo.save(user);
    }

    public User login(String email, String password) {

    User user = repo.findByEmail(email).orElse(null);

    if (user == null) {
        throw new RuntimeException("User not found");
    }

    if (!user.getPassword().equals(password)) {
        throw new RuntimeException("Invalid password");
    }

    return user;
}
}