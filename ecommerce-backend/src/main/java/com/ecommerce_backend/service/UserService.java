package com.ecommerce_backend.service;

import com.ecommerce_backend.Exception.UserNotFoundException;
import com.ecommerce_backend.entity.User;
import com.ecommerce_backend.mapper.UserMapper;
import com.ecommerce_backend.model.UserModel;
import com.ecommerce_backend.model.UserRegister;
import com.ecommerce_backend.repository.UserRepository;
import org.jspecify.annotations.Nullable;
import org.mapstruct.factory.Mappers;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.ObjectUtils;

import java.time.LocalDateTime;

@Service
public class UserService {

    private  final UserRepository userRepository;
    private  final BCryptPasswordEncoder bCryptPasswordEncoder;
    private final UserMapper userMapper = UserMapper.INSTANCE;

    public UserService(UserRepository userRepository, BCryptPasswordEncoder bCryptPasswordEncoder) {
        this.userRepository = userRepository;
        this.bCryptPasswordEncoder = bCryptPasswordEncoder;
    }

    public UserModel findUserByEmail(String email) {
        if (!ObjectUtils.isEmpty(email)){
          return userMapper.toDto(userRepository.findByEmail(email));
        }
        throw new UserNotFoundException(email);

    }

    public UserModel findUserByUserName(String userName) {
        if(ObjectUtils.isEmpty(userName)){
            throw new UserNotFoundException(userName);
        }
        return userMapper.toDto(userRepository.findByUsername(userName));
    }


}
