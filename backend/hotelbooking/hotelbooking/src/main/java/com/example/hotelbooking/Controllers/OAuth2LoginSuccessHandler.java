package com.example.hotelbooking.security;

import com.example.hotelbooking.Model.Users;
import com.example.hotelbooking.Repo.UsersRepo;
import com.example.hotelbooking.services.JWTService;
import com.example.hotelbooking.services.UserService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class OAuth2LoginSuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    @Autowired
    private UsersRepo usersRepo;

    @Autowired
    @Lazy
    private UserService userService;

    @Autowired
    private JWTService jwtService;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
                                        Authentication authentication) throws IOException, ServletException {


        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        String email = oAuth2User.getAttribute("email");


        Users user = usersRepo.findByUsername(email);
        if (user == null) {
            user = new Users();
            user.setUsername(email);
            user.setPassword("OAUTH2_SERVER_MANAGED_BYPASS");
            userService.register(user);
        }


        String appToken = jwtService.generateToken(user.getUsername());


        String targetUrl = "http://127.0.0.1:5500/index.html?token=" + appToken;
        getRedirectStrategy().sendRedirect(request, response, targetUrl);
    }
}
