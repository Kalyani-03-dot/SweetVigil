package com.SweetVigil.Controllers;

import com.SweetVigil.DTO.LoginDTO;
import com.SweetVigil.DTO.UserDTO;
import com.SweetVigil.Repositories.UnverifiedUserRepository;
import com.SweetVigil.Repositories.UserRepository;
import com.SweetVigil.Service.UserService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
//import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.validation.BindingResult;
import org.springframework.validation.FieldError;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@Validated
@RequestMapping(path = "/user")
public class UserController {

    private final UserService userService;
    private final UnverifiedUserRepository unverifiedUserRepository;
    private final UserRepository userRepository;



    public UserController(UserService userService,
                          UnverifiedUserRepository unverifiedUserRepository,
                          UserRepository userRepository) {
        this.userService = userService;
        this.unverifiedUserRepository = unverifiedUserRepository;
        this.userRepository = userRepository;
    }


    @GetMapping("/{userID}")
    public ResponseEntity<UserDTO> getUserByID(@PathVariable Long userID) {
        return userService.getUserById(userID)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<UserDTO> createUser(@RequestBody @Valid UserDTO inputUser) {
        UserDTO savedUser = userService.createNewUser(inputUser);
        return new ResponseEntity<>(savedUser, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody @Valid LoginDTO loginDTO, BindingResult result) {
        if (result.hasErrors()) {
            List<String> errors = result.getFieldErrors().stream()
                    .map(FieldError::getDefaultMessage)
                    .collect(Collectors.toList());
            return ResponseEntity.badRequest().body(errors);
        }

        boolean isValid = userService.verifyLogin(loginDTO.getEmail(), loginDTO.getPassword());

        if (!isValid) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Invalid email or password"));
        }

        return ResponseEntity.ok(Map.of("message", "Login successful"));
    }
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody UserDTO user, BindingResult result) {
        if (result.hasErrors()) {
            Map<String, String> errors = result.getFieldErrors().stream()
                    .collect(Collectors.toMap(
                            FieldError::getField,
                            FieldError::getDefaultMessage,
                            (existing, replacement) -> existing
                    ));
            return ResponseEntity.badRequest().body(errors);
        }

        try {
            String response = userService.saveUser(user);

            if (response.toLowerCase().contains("invalid") ||
                    response.toLowerCase().contains("already")) {
                return ResponseEntity.badRequest().body(Map.of("general", response));
            }

            return ResponseEntity.ok(Map.of("message", response));

        } catch (Exception ex) {
            // Optional: Log the error with your logger or printStackTrace
            ex.printStackTrace();
            throw new RuntimeException("Something went wrong during registration.");
        }
    }


    @PutMapping("/{userID}")
    public ResponseEntity<UserDTO> updateUserByID(
            @RequestBody @Valid UserDTO userDTO,
            @PathVariable Long userID) {

        return ResponseEntity.ok(userService.updateUserByID(userID, userDTO));
    }

    @DeleteMapping("/{userID}")
    public ResponseEntity<Boolean> deleteUserByID(@PathVariable Long userID) {
        boolean isDeleted = userService.deleteUserByID(userID);
        if (isDeleted) return ResponseEntity.ok(true);
        return ResponseEntity.notFound().build();
    }

    @PatchMapping("/{userID}")
    public ResponseEntity<UserDTO> updatePartialUserByID(
            @RequestBody Map<String, Object> updates,
            @PathVariable Long userID) {

        UserDTO updatedUser = userService.updatePartialUserByID(userID, updates);
        if (updatedUser == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(updatedUser);
    }
}
