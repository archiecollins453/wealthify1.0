package com.sbtech.wealthify.repository;

import com.sbtech.wealthify.model.Transaction;
import com.sbtech.wealthify.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long>
{
    List<Transaction> findByUser(User user);
}