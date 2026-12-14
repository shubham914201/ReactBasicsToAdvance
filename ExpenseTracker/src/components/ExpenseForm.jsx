
import { useState } from 'react';

const ExpenseForm = ({ addExpense }) => {

    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Food");
    const [taxRate, setTaxRate] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        const newExpense = {
            id: Date.now(),
            name: name,
            amount: Number(amount),
            category: category,
            taxRate: Number(taxRate)
        };

        addExpense(newExpense);

        // Clear form
        setName("");
        setAmount("");
        setCategory("Food");
        setTaxRate("");
    }

    return (
        <div>
            <h2>Add New Expense</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Expense name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0.01"
                    step="0.01"
                    required
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Education">Education</option>
                    <option value="Rent">Rent</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Others">Others</option>
                </select>

                <input
                    type="number"
                    placeholder="Tax percentage"
                    value={taxRate}
                    onChange={(e) => setTaxRate(e.target.value)}
                    min="0"
                    max="100"
                    step="0.01"
                    required
                />

                <button type="submit">Add Expense</button>

            </form>
        </div>
    );
};

export default ExpenseForm;
