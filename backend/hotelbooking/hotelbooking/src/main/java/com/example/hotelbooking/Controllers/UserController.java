package com.example.hotelbooking.Controllers;


import com.example.hotelbooking.Model.Users;
import com.example.hotelbooking.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private PasswordEncoder passwordEncoder;

@PostMapping("/register")
public Users register(@RequestBody Users user){
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    return userService.register(user);
}

@PostMapping("/login")
public String login(@RequestBody Users users){
    return userService.verify(users);
}


}
