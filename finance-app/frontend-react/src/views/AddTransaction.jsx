import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import './AddTransaction.css';

// SVG Icons
const BackIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
);

const AddTransaction = () => {
    const navigate = useNavigate();
    const [type, setType] = useState('expense'); // 'income' | 'expense'
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const transaction = {
            type,
            amount: parseFloat(amount),
            description,
            category,
            date
        };
        console.log('Transaction:', transaction);
        alert('Transação salva com sucesso!');
        navigate('/');
    };

    return (
        <div className="add-transaction-view">
            <header className="at-header">
                <button className="back-btn" onClick={() => navigate('/')}>
                    <BackIcon />
                </button>
                <h2 className="at-title">Nova Transação</h2>
            </header>

            <div className="type-toggle">
                <div
                    className={`type-btn ${type === 'income' ? 'active income' : ''}`}
                    onClick={() => setType('income')}
                >
                    Ganho
                </div>
                <div
                    className={`type-btn ${type === 'expense' ? 'active expense' : ''}`}
                    onClick={() => setType('expense')}
                >
                    Gasto
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="amount-section">
                    <label className="amount-label">Valor</label>
                    <div className="amount-wrapper">
                        <span className="currency-symbol">R$</span>
                        <input
                            type="number"
                            className="amount-input"
                            placeholder="0,00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                            step="0.01"
                            autoFocus
                        />
                    </div>
                </div>

                <div className="form-section">
                    <div className="input-group">
                        <label className="input-label">Categoria</label>
                        <select
                            className="input-field"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        >
                            <option value="">Selecione a categoria</option>
                            <option value="Alimentação">Alimentação</option>
                            <option value="Transporte">Transporte</option>
                            <option value="Salário">Salário</option>
                            <option value="Saúde">Saúde</option>
                            <option value="Lazer">Lazer</option>
                            <option value="Educação">Educação</option>
                            <option value="Outros">Outros</option>
                        </select>
                    </div>

                    <Input
                        label="Data"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />

                    <Input
                        label="Nota (Opcional)"
                        placeholder="Ex: Jantar com amigos..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="save-btn-container">
                    <Button
                        type="submit"
                        fullWidth
                        variant="primary" /* Always green for save action typically, or match type */
                        style={{
                            backgroundColor: 'var(--primary)',
                            color: 'white'
                        }}
                    >
                        Salvar
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default AddTransaction;
