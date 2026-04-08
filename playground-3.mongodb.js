use('BD3-noSQL-Produtos');

// Produtos com preço maior que 700
db['bd3-nosql-atv2'].find({
    "Valor": { $gt: 700 }
});

// Produtos com preço menor que 450
db['bd3-nosql-atv2'].find({
    "Valor": { $lt: 450 }
});

// Produtos com preço entre 500 e 950
db['bd3-nosql-atv2'].find({
    "Valor": {
        $gte: 500,
        $lte: 950
    }
});
