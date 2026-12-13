
package com.example.ecommerce.user.dto;

public class AuthResponse {

    private Long id;
    private String name;
    private String email;
    private String contactNumber;
    private String role;
    private String token;
    private String message;

    public AuthResponse(
        String token,
        Long id,
        String name,
        String email,
        String contactNumber,
        String role
    ) {
        this.token = token;
        this.id = id;
        this.name = name;
        this.email = email;
        this.contactNumber = contactNumber;
        this.role = role;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public String getRole() {
        return role;
    }

    public String getToken() {
        return token;
    }

    public String getMessage() {
        return message;
    }
}
