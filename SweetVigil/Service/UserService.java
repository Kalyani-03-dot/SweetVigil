package com.SweetVigil.Service;

import com.SweetVigil.DTO.UserDTO;
import com.SweetVigil.Entities.UserEntity;
import com.SweetVigil.Repositories.UserRepository;

import jakarta.transaction.Transactional;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.util.ReflectionUtils;

import java.lang.reflect.Field;
import java.security.MessageDigest;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final ModelMapper modelMapper;
    private final MessageDigest passwordHasher;  // ✅ Replaced PasswordEncoder

    @Autowired
    public UserService(UserRepository userRepository,
                       ModelMapper modelMapper,
                       MessageDigest passwordHasher) {
        this.userRepository = userRepository;
        this.modelMapper = modelMapper;
        this.passwordHasher = passwordHasher;
    }

    private String hashPassword(String rawPassword) {
        byte[] hash = passwordHasher.digest(rawPassword.getBytes());
        return Base64.getEncoder().encodeToString(hash);
    }

    public Optional<UserDTO> getUserById(Long id) {
        return userRepository.findById(id)
                .map(userEntity -> modelMapper.map(userEntity, UserDTO.class));
    }

    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(userEntity -> modelMapper.map(userEntity, UserDTO.class))
                .collect(Collectors.toList());
    }

    public UserDTO createNewUser(UserDTO inputUser) {
        UserEntity toSaveEntity = modelMapper.map(inputUser, UserEntity.class);
        UserEntity savedUserEntity = userRepository.save(toSaveEntity);
        return modelMapper.map(savedUserEntity, UserDTO.class);
    }

    public UserDTO updateUserByID(Long userID, UserDTO userDTO) {
        UserEntity userEntity = modelMapper.map(userDTO, UserEntity.class);
        userEntity.setUserId(userID);
        UserEntity savedUserEntity = userRepository.save(userEntity);
        return modelMapper.map(savedUserEntity, UserDTO.class);
    }

    public boolean isUserExistsById(Long userID) {
        return userRepository.existsById(userID);
    }

    public boolean deleteUserByID(Long userID) {
        if (!isUserExistsById(userID)) return false;
        userRepository.deleteById(userID);
        return true;
    }

    public UserDTO updatePartialUserByID(Long userID, Map<String, Object> updates) {
        Optional<UserEntity> optionalUser = userRepository.findById(userID);
        if (optionalUser.isEmpty()) return null;

        UserEntity userEntity = optionalUser.get();

        updates.forEach((field, value) -> {
            Field fieldToUpdate = ReflectionUtils.findField(UserEntity.class, field);
            if (fieldToUpdate != null) {
                fieldToUpdate.setAccessible(true);
                ReflectionUtils.setField(fieldToUpdate, userEntity, value);
            }
        });

        UserEntity updatedUser = userRepository.save(userEntity);
        return modelMapper.map(updatedUser, UserDTO.class);
    }

    public boolean verifyLogin(String email, String password) {
        UserEntity user = userRepository.findByEmail(email);
        if (user == null) return false;

        String hashedInput = hashPassword(password);

        System.out.println("RAW: " + password);
        System.out.println("HASHED INPUT: " + hashedInput);
        System.out.println("STORED: " + user.getPassword());

        return hashedInput.equals(user.getPassword());  // ✅ Compare hashes
    }

    @Transactional
    public String saveUser(UserDTO userDto) {
        if (userRepository.existsByEmail(userDto.getEmail())) {
            return "Email already exists!";
        }

        UserEntity userEntity = new UserEntity();
        userEntity.setName(userDto.getName());
        userEntity.setEmail(userDto.getEmail());
        userEntity.setAge(userDto.getAge());
        userEntity.setPassword(hashPassword(userDto.getPassword())); // ✅ Hash password
        userEntity.setIsActive(true);

        userRepository.save(userEntity);

        return "User registered successfully!";
    }
}
