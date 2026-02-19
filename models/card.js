import mongoose from "mongoose";

const cardSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    suit: {
        type: String,
        required: true
    }
});

export const cardmodel = mongoose.model("Card", cardSchema);
