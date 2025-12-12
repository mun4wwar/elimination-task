const bukuAwal = [{
            id: "BK001",
            title: "How to Learn JavaScript",
            stock: 10,
            price: 75000
        },
        {
            id: "BK002",
            title: "SQL Guide Book",
            stock: 5,
            price: 85000
        },
        {
            id: "BK003",
            title: "Web Development",
            stock: 8,
            price: 95000
        },
    ];
const enigmaBookstore = {
    data: [...bukuAwal],

    addProduct (book) {
        const alreadyExist = this.data.find((b) => b.id === id);
        if (alreadyExist) throw new Error(`Product with  ID ${id} already exist`);
        this.data.push(book);
        console.log(`${title} has successfully added to Book Store`);
    },
    updateProduct (id, newStock) {
        const book = this.data.find((b) => b.id === id);
        if (!book) throw new Error("ID Book isn't found");
        book.stock = newStock
        
        console.log(`book ${id} has successfully updated to Book Store`);
    },
    findBook (id) {
        const book = this.data.find(b => b.id === id);
        if (!book) throw new Error("ID tidak ditemukan");
        return book;
    },
    deleteBook (id) {
        const book = this.data.find(b => b.id === id);
        if (!book) throw new Error("ID tidak ditemukan");
        this.data.
    },
    // totalValue() {
    //     return this.data.reduce((acc, curr) => acc + curr.stock * curr.price, 0);
    // }
};

// enigmaBookstore.addProduct({
//     id: "P0009",
//     title: "Programming Pen",
//     stock: 50,
//     price: 150000
// })
// enigmaBookstore.updateProduct("BK003", 78)
// console.log(enigmaBookstore.findBook("BK001"));

// const totalValue = enigmaBookstore.data.reduce((acc, curr) => acc + curr.stock * curr.price, 0);
// console.log(totalValue);

console.log(enigmaBookstore.deleteBook("BK001"));