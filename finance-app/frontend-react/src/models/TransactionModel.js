class TransactionModel {
    constructor(data) {
        this.id = data.id;
        this.type = data.type;
        this.value = Number(data.value);
        this.category = data.category;
        this.date = new Date(data.date);
        this.description = data.description;
    }
}

export default TransactionModel;
