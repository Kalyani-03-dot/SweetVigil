package com.SweetVigil.Annotations;

import com.SweetVigil.DTO.UserDTO;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class UserConfirmPassValidator implements ConstraintValidator<UserConfirmPassValidation, Object> {
    @Override
    public boolean isValid(Object obj, ConstraintValidatorContext context) {
        if (obj == null) return false;

        UserDTO user = (UserDTO) obj;
        String password = user.getPassword();
        String confirmPassword = user.getConfirmPassWord();

        if (password == null || confirmPassword == null) return false;

        return password.equals(confirmPassword);
    }

}
