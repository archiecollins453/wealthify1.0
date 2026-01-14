package com.sbtech.wealthify.controller;

import com.sbtech.wealthify.model.Transaction;
import com.sbtech.wealthify.model.User;
import com.sbtech.wealthify.repository.UserRepository;
import com.sbtech.wealthify.service.TransactionService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/transactions")
public class TransactionController
{

    private final TransactionService transactionService;
    private UserRepository userRepository ;

    public TransactionController(TransactionService transactionService , UserRepository userRepository) {
        this.transactionService = transactionService;
        this.userRepository = userRepository;
    }

    @PostMapping("/addTransaction")
    public Transaction addTransaction(@RequestParam String userIdString,@RequestParam String type ,@RequestParam double amount,@RequestParam String description)
    {
        Transaction transaction = new Transaction();
    System.out.println("HELLOOOOOOOO");
        transaction.setAmount(amount);
        transaction.setUser(userRepository.findById(Long.valueOf(userIdString))
                .orElseThrow(() -> new RuntimeException("Invalid credentials - user not found")));
        transaction.setTransactionType(type);
        transaction.setDescription(description);

        return transactionService.createTransaction(transaction);
    }

    @GetMapping("/user")
    public List<Transaction> getTransactionsByUser(@RequestParam Long userId, @RequestParam(required = false, defaultValue = "7") int day)
    {
        User user = new User();
        user.setId(userId);
        return transactionService.getUserTransactions(user);
    }

    @PostMapping("/upload")
    public Transaction uploadReceipt(
            @RequestParam("file") MultipartFile file,
            @RequestParam("amount") Double amount,
            @RequestParam("description") String description,
            @RequestParam("userId") Long userId
    ) throws IOException {

        // Create uploads directory if it doesn't exist
        Path uploadDir = Paths.get("uploads");
        if (!Files.exists(uploadDir)) {
            Files.createDirectories(uploadDir);
        }

        // Create a unique filename
        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path filePath = uploadDir.resolve(filename);

        // Save file to local folder
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        // Create transaction record
        Transaction transaction = new Transaction();
        transaction.setAmount(amount);
        transaction.setDescription(description);
        transaction.setReceiptPath(filePath.toString());

        User user = new User();
        user.setId(userId);

        return transactionService.createTransaction(transaction);
    }
}
