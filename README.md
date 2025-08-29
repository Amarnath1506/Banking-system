# Banking-system
Banking model system
A simple **banking system web application** built with **HTML, CSS, and JavaScript**.  
It allows users to create cards, add accounts with balances, perform transfers, and print/save payment receipts as PDF.  

---

## **Features**

### 1. Homepage
- Navigation to **Cards** or **Banking** sections.  

### 2. Cards
- Create a new card with:
  - Name of Card  
  - Branch  
  - Expiry Date  
  - Random 16-digit card number is generated automatically.  
- **Duplicate card creation is prevented**.  

### 3. Banking
#### Add Account
- Add new bank accounts with:
  - Account Number  
  - Branch  
  - Customer Name  
  - Address  
  - Contact  
  - Initial Balance  
- **Duplicate account numbers are prevented**.  

#### Transfer
- Perform fund transfer between accounts:
  - Select Debit Account (balance is shown)  
  - Enter Credit Account Number  
  - Enter Amount  
  - Date of Transfer & Purpose  
- **Insufficient balance is validated** before transfer.  
- **Balances are automatically updated** after transfer.  

### 4. Payment Success
- Shows transfer details and remaining balance of the debit account.  
- Option to **print or save as PDF**.  

---

## **Technologies Used**
- HTML  
- CSS  
- JavaScript  
- [jsPDF](https://cdnjs.com/libraries/jspdf) (for PDF generation)  
- Browser `localStorage` for storing accounts, cards, and payment data  

---

## **Project Structure**
