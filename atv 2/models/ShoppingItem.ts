import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    valor: { type: Number, required: true }
});

export const ShoppingItem = mongoose.model('ShoppingItem', itemSchema, 'shoppingitems');