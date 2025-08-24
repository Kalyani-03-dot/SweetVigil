package com.SweetVigil.Repositories;

import com.SweetVigil.Entities.UnverifiedUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UnverifiedUserRepository extends JpaRepository<UnverifiedUser, Long> {
    Optional<UnverifiedUser> findByEmail(String email);
    void deleteByEmail(String email);
}

