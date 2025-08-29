// Random 16-digit card number
function generateCardNumber() {
    let cardNumber = '';
    for (let i = 0; i < 16; i++) {
        cardNumber += Math.floor(Math.random() * 10);
    }
    return cardNumber;
}

// Handle Card creation
document.addEventListener('DOMContentLoaded', () => {
    const cardForm = document.getElementById('cardForm');
    if(cardForm){
        cardForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('cardName').value;
            const branch = document.getElementById('cardBranch').value;
            const expiry = document.getElementById('expiryDate').value;

            // Get existing cards
            const cards = JSON.parse(localStorage.getItem('cards') || '[]');

            // Check duplicate
            const duplicate = cards.find(card => card.name === name && card.branch === branch && card.expiry === expiry);
            if(duplicate){
                alert('Error: Duplicate card creation is not allowed!');
                return;
            }

            const cardNumber = generateCardNumber();
            const newCard = { name, branch, expiry, cardNumber };
            cards.push(newCard);
            localStorage.setItem('cards', JSON.stringify(newCard ? cards : []));

            const result = document.getElementById('cardResult');
            result.innerHTML = `<h3>Card Created Successfully!</h3>
                                <p>Name: ${name}</p>
                                <p>Branch: ${branch}</p>
                                <p>Expiry: ${expiry}</p>
                                <p>Card Number: ${cardNumber}</p>`;
            cardForm.reset();
        });
    }
});

// Show Banking forms dynamically
function showForm(type){
    const container = document.getElementById('bankFormContainer');

    if(type === 'addAccount'){
        container.innerHTML = `
            <h2>Add Account</h2>
            <form id="addAccountForm">
                <label>Account Number:</label><input type="text" required><br>
                <label>Branch:</label><input type="text" required><br>
                <label>Customer Name:</label><input type="text" required><br>
                <label>Address:</label><input type="text" required><br>
                <label>Contact:</label><input type="text" required><br>
                <label>Initial Balance:</label><input type="number" min="0" required><br>
                <button type="submit">Add Account</button>
            </form>`;

        const addAccountForm = document.getElementById('addAccountForm');
        addAccountForm.addEventListener('submit', (e)=>{
            e.preventDefault();
            const accounts = JSON.parse(localStorage.getItem('accounts') || '[]');
            const newAccount = {
                accountNumber: addAccountForm[0].value,
                branch: addAccountForm[1].value,
                name: addAccountForm[2].value,
                address: addAccountForm[3].value,
                contact: addAccountForm[4].value,
                balance: parseFloat(addAccountForm[5].value)
            };

            // Check duplicate account number
            const duplicateAcc = accounts.find(acc => acc.accountNumber === newAccount.accountNumber);
            if(duplicateAcc){
                alert('Error: Account with this number already exists!');
                return;
            }

            accounts.push(newAccount);
            localStorage.setItem('accounts', JSON.stringify(accounts));
            alert('Account Added Successfully!');
            addAccountForm.reset();
        });

    } else if(type === 'transfer'){
        const accounts = JSON.parse(localStorage.getItem('accounts') || '[]');
        container.innerHTML = `
            <h2>Transfer</h2>
            <form id="transferForm">
                <label>Debit Account:</label>
                <select id="debitAccount" required>
                    <option value="">Select</option>
                    ${accounts.map(acc=>`<option value="${acc.accountNumber}">${acc.accountNumber} - ${acc.name}</option>`).join('')}
                </select><br>
                <p id="debitBalance"></p>
                <label>Credit Account Number:</label><input type="text" required><br>
                <label>Amount:</label><input type="number" required><br>
                <label>Date of Transfer:</label><input type="date" required><br>
                <label>Purpose:</label><input type="text" required><br>
                <button type="submit">Transfer</button>
            </form>`;

        const debitAccountSelect = document.getElementById('debitAccount');
        const debitBalanceDisplay = document.getElementById('debitBalance');

        debitAccountSelect.addEventListener('change', () => {
            const selectedAcc = accounts.find(acc => acc.accountNumber === debitAccountSelect.value);
            debitBalanceDisplay.innerText = selectedAcc ? `Balance: $${selectedAcc.balance.toFixed(2)}` : '';
        });

        const transferForm = document.getElementById('transferForm');
        transferForm.addEventListener('submit', (e)=>{
            e.preventDefault();
            const debitAccNum = debitAccountSelect.value;
            const creditAccNum = transferForm[2].value;
            const amount = parseFloat(transferForm[3].value);

            const debitAcc = accounts.find(acc=>acc.accountNumber===debitAccNum);
            if(!debitAcc) return alert('Error: Invalid Debit Account');

            if(amount > debitAcc.balance) return alert('Error: Insufficient Balance!');

            debitAcc.balance -= amount;

            const creditAcc = accounts.find(acc=>acc.accountNumber===creditAccNum);
            if(creditAcc) creditAcc.balance += amount;

            localStorage.setItem('accounts', JSON.stringify(accounts));

            const paymentData = {
                debit: debitAccNum,
                credit: creditAccNum,
                amount: amount,
                date: transferForm[4].value,
                purpose: transferForm[5].value,
                debitBalance: debitAcc.balance
            };
            localStorage.setItem('paymentData', JSON.stringify(paymentData));
            window.location.href = 'payment-success.html';
        });
    }
}

// Print or Save as PDF
function printOrSave(){
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const details = document.getElementById('paymentDetails').innerText;
    doc.text(details, 10, 10);
    doc.save('payment.pdf');
}

// Load payment data on success page
document.addEventListener('DOMContentLoaded', () => {
    const paymentDiv = document.getElementById('paymentDetails');
    if(paymentDiv){
        const data = JSON.parse(localStorage.getItem('paymentData'));
        paymentDiv.innerHTML = `<p>Debit Account: ${data.debit}</p>
                                <p>Credit Account: ${data.credit}</p>
                                <p>Amount: ${data.amount}</p>
                                <p>Date: ${data.date}</p>
                                <p>Purpose: ${data.purpose}</p>
                                <p>Remaining Balance (Debit): ${data.debitBalance.toFixed(2)}</p>`;
    }
});