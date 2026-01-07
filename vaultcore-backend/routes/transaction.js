const express = require("express");
const User = require("../models/User");
const Transaction = require("../models/Transaction");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/transfer", authMiddleware, async (req, res) => {
  const { toAccount, amount } = req.body;

  const sender = await User.findById(req.userId);
  const receiver = await User.findOne({ accountNo: toAccount });

  if (!receiver) {
    return res.status(404).json({ message: "Receiver not found" });
  }

  if (sender.balance < amount) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  // Update balances
  sender.balance -= amount;
  receiver.balance += amount;

  await sender.save();
  await receiver.save();

  // Save transaction
  const transaction = new Transaction({
    from: sender.accountNo,
    to: receiver.accountNo,
    amount,
  });

  await transaction.save();

  res.json({ message: "Transfer successful" });
});

module.exports = router;
