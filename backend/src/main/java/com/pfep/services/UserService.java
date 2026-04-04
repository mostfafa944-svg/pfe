package com.pfep.services;

import com.pfep.dto.ChangePasswordRequest;
import com.pfep.dto.UpdateProfileRequest;
import com.pfep.dto.UserDTO;
import com.pfep.enums.Role;
import com.pfep.models.User;
import com.pfep.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Base64;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final ActivityLogService activityLogService;
    private final PasswordEncoder passwordEncoder;

    public Page<UserDTO> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable).map(this::toDTO);
    }

    public UserDTO getMe() {
        User user = getCurrentUser();
        return toDTO(user);
    }

    public UserDTO updateProfile(UpdateProfileRequest request) {
        User user = getCurrentUser();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        userRepository.save(user);
        activityLogService.log("UPDATE_PROFILE", "Profile updated: " + user.getEmail(),
                user.getEmail(), "USER", user.getId());
        return toDTO(user);
    }

    public void changePassword(ChangePasswordRequest request) {
        User user = getCurrentUser();
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Current password is incorrect");
        }
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
        activityLogService.log("CHANGE_PASSWORD", "Password changed: " + user.getEmail(),
                user.getEmail(), "USER", user.getId());
    }

    public UserDTO uploadAvatar(MultipartFile file) throws IOException {
        User user = getCurrentUser();
        String base64 = Base64.getEncoder().encodeToString(file.getBytes());
        user.setProfilePicture(base64);
        userRepository.save(user);
        return toDTO(user);
    }

    public UserDTO changeRole(Long userId, Role newRole) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setRole(newRole);
        userRepository.save(user);
        activityLogService.log("CHANGE_ROLE", "Role changed to " + newRole + " for: " + user.getEmail(),
                getCurrentEmail(), "USER", userId);
        return toDTO(user);
    }

    public UserDTO toggleStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setEnabled(!user.isEnabled());
        userRepository.save(user);
        activityLogService.log("TOGGLE_STATUS",
                "User " + (user.isEnabled() ? "enabled" : "disabled") + ": " + user.getEmail(),
                getCurrentEmail(), "USER", userId);
        return toDTO(user);
    }

    public void deleteUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        userRepository.delete(user);
        activityLogService.log("DELETE_USER", "User deleted: " + user.getEmail(),
                getCurrentEmail(), "USER", userId);
    }

    public UserDTO toDTO(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .role(user.getRole())
                .enabled(user.isEnabled())
                .createdAt(user.getCreatedAt())
                .profilePicture(user.getProfilePicture())
                .build();
    }

    private User getCurrentUser() {
        String email = getCurrentEmail();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private String getCurrentEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }
}
