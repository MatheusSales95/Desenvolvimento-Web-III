import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
import { ShoppingItem } from '../models/ShoppingItem.js'

const app = express();
app.use(cors()); 
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/shopping-list')
    .then(() => console.log("Conectado ao MongoDB"))
    .catch(err => console.error("Erro ao conectar:", err));


app.get('/items', async (req, res) => {
    const { q } = req.query;
    let filter = {};
    if (q) {
        filter = { 
            $or: [
                { nome: new RegExp(q as string, 'i') },
                { valor: isNaN(Number(q)) ? undefined : Number(q) }
            ].filter(Boolean)
        };
    }
    const items = await ShoppingItem.find(filter);
    res.json(items);
});

app.post('/items', async (req, res) => {
    const newItem = new ShoppingItem(req.body);
    await newItem.save();
    res.json(newItem);
});

app.put('/items/:id', async (req, res) => {
    const updatedItem = await ShoppingItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedItem);
});

app.delete('/items/:id', async (req, res) => {
    await ShoppingItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Item removido" });
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));