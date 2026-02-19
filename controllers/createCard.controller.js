import { cardmodel } from "../models/card.js";

export const createCardController = async (req, res) => {
    console.log("Reached")
    const { name, suit } = req.body;

    try {
        const newCard = new cardmodel({ name, suit });
        const savedCard = await newCard.save();

        res.status(201).json({
            message: "Card created successfully",
            card: savedCard
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create card",
            error: error.message
        });
    }
};
