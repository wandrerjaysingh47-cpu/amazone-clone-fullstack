package com.example.hotelbooking.services;

import com.example.hotelbooking.Model.Cart;
import com.example.hotelbooking.Model.Users;
import com.example.hotelbooking.Repo.CartRepository;
import com.example.hotelbooking.Repo.UsersRepo;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UsersRepo usersRepo;
    @Autowired
    private CartRepository cartRepository;
    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private JWTService jwtService;

    @Transactional
    public Users register(Users user) {

        usersRepo.save(user);

        Cart cart = new Cart();
        cart.setUser(user);
        cartRepository.save(cart);
        return user;

    }

    public String verify(Users users) {
        Authentication authentication = authenticationManager
                .authenticate(new UsernamePasswordAuthenticationToken(users.getUsername(),users.getPassword()));


        if(authentication.isAuthenticated()){
            return jwtService.generateToken(users.getUsername());
        }
           return "failed";
    }
}
