package com.SweetVigil.DTO;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SugarLevelDTO {

    @NotBlank(message = "Email is required")
    @Email(message = "Email should be valid")
    private String email;

    @NotBlank(message = "Type is required")
    @Pattern(regexp = "^(fasting|post|random)$", message = "Type must be fasting, post, or random")
    private String type;

    @NotNull(message = "Date is required")
    @JsonFormat(pattern = "yyyy-MM-dd") // <-- VERY IMPORTANT
    private LocalDate date;

    @NotNull(message = "Time is required")
    @JsonFormat(pattern = "HH:mm") // <-- VERY IMPORTANT
    private LocalTime time;

    @NotNull(message = "Value is required")
    @DecimalMin(value = "50.0", message = "Minimum value is 50")
    @DecimalMax(value = "500.0", message = "Maximum value is 500")
    private Double value;
}
