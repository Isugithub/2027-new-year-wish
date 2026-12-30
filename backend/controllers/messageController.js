
const Message = require("../models/Message");

// Collection closes at midnight on December 31,
// Sri Lankan time.
const COLLECTION_DEADLINE = new Date(
  "2026-12-31T23:59:59.999+05:30"
);

exports.getMessageCount = async (_req, res) => {
  try {
    const count = await Message.countDocuments();
    return res.json({ count });
  } catch (error) {
    console.error("Message count error:", error);
    return res.status(500).json({
      message: "Unable to load message count.",
    });
  }
};

exports.createMessage = async (req, res) => {
  try {
    if (Date.now() > COLLECTION_DEADLINE.getTime()) {
      return res.status(403).json({
        message: "The memory bag is now closed. Thank you!",
      });
    }

    const { name, message, anonymous } = req.body;

    if (typeof message !== "string") {
      return res.status(400).json({
        message: "Please provide a valid message.",
      });
    }

    if (typeof anonymous !== "boolean") {
      return res.status(400).json({
        message: "Please select your identity preference.",
      });
    }

    const cleanMessage = message.trim();
    const cleanName = typeof name === "string" ? name.trim() : "";

    if (cleanMessage.length < 10 || cleanMessage.length > 1000) {
      return res.status(400).json({
        message: "Message must contain 10–1000 characters.",
      });
    }

    if (!anonymous && (!cleanName || cleanName.length > 60)) {
      return res.status(400).json({
        message: "Please enter a valid name.",
      });
    }

    const newMessage = await Message.create({
      name: anonymous ? "" : cleanName,
      message: cleanMessage,
      anonymous,
    });

    return res.status(201).json({
      success: true,
      message: "Your letter has been safely stored!",
      id: newMessage._id,
    });

  } catch (error) {
    console.error("Message submission error:", error);

    return res.status(500).json({
      message: "Unable to save your letter. Please try again.",
    });
  }
};
