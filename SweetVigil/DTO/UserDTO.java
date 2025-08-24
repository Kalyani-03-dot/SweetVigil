package com.SweetVigil.DTO;

import com.SweetVigil.Annotations.UserConfirmPassValidation;
import com.SweetVigil.Annotations.UserPasswordValidation;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@UserConfirmPassValidation
public class UserDTO {

    @NotBlank(message = "Required Field")
    @Size(min=3 ,max=10 ,message = "Name size should be between 3 and 10")
    public String name;

    @NotBlank(message = "Required Field")
    @Email(message = "Email Should be valid")
    public String email;

    @NotNull(message = "Required Field")
    @Max(value =  80, message = "Age should be max 80")
    @Min(value = 18, message = "Age should be atleast 18")
    public Integer age ;

    @NotBlank(message = "Password is required")
    @Size(min = 8, message = "Password must be at least 8 characters long")
    @UserPasswordValidation(message = "Password must include uppercase, lowercase, number, and special character")
    public String password;

    @NotBlank(message = "Confirm Password is required")
    public String confirmPassWord;

//    @NotBlank(message = "Confirm Password is required")
//    public String confirmPassWord;

}
