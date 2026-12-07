// GET FORM ELEMENTS
const businessName = document.getElementById("businessName");
const businessAddress = document.getElementById("businessAddress");
const businessPhone = document.getElementById("businessPhone");
const businessEmail = document.getElementById("businessEmail");

const customerName = document.getElementById("customerName");
const customerAddress = document.getElementById("customerAddress");

const invoiceNumber = document.getElementById("invoiceNumber");
const invoiceDate = document.getElementById("invoiceDate");
const vatRate = document.getElementById("vatRate");

const itemTable = document.getElementById("itemTable");
const addItemButton = document.getElementById("addItem");
const printButton = document.getElementById("printInvoice");

// GET INVOICE PREVIEW ELEMENTS
const businessDisplay = document.getElementById("businessDisplay");
const addressDisplay = document.getElementById("addressDisplay");
const phoneDisplay = document.getElementById("phoneDisplay");
const emailDisplay = document.getElementById("emailDisplay");

const displayCustomer = document.getElementById("displayCustomer");
const customerAddressDisplay = document.getElementById("customerAddressDisplay");

const displayInvoiceNumber = document.getElementById("displayInvoiceNumber");
const displayDate = document.getElementById("displayDate");
const displayVatRate = document.getElementById("displayVatRate");

const previewItems = document.getElementById("previewItems");

const subtotalDisplay = document.getElementById("subtotal");
const vatAmountDisplay = document.getElementById("vatAmount");
const grandTotalDisplay = document.getElementById("grandTotal");
const formGrandTotal = document.getElementById("formGrandTotal");


// FORMAT MONEY TO TWO DECIMAL PLACES
function formatMoney(amount) {
    return "₦" + amount.toFixed(2);
}


// CREATE ITEM ROW
function createItemRow() {

    const row = document.createElement("tr");

    row.innerHTML = `
        <td class="itemNumber"></td>

        <td>
            <input type="text"
            class="itemDescription"
            placeholder="Item description">
        </td>

        <td>
            <input type="number"
            class="itemQuantity"
            value="1"
            min="1">
        </td>

        <td>
            <input type="number"
            class="itemPrice"
            value="0"
            min="0"
            step="0.01">
        </td>

        <td class="lineTotal">₦0.00</td>

        <td>
            <button type="button" class="removeItem">
                <i class="fa-solid fa-trash"></i>
            </button>
        </td>
    `;

    itemTable.appendChild(row);

    // UPDATE CALCULATIONS WHEN INPUT CHANGES
    row.querySelectorAll("input").forEach(input => {
        input.addEventListener("input", calculateInvoice);
    });

    // REMOVE ITEM
    row.querySelector(".removeItem").addEventListener("click", function () {
        row.remove();
        calculateInvoice();
    });

    calculateInvoice();
}


// CREATE THREE INITIAL ITEM ROWS
for (let i = 0; i < 3; i++) {
    createItemRow();
}


// ADD MORE ITEMS
addItemButton.addEventListener("click", function () {
    createItemRow();
});


// CALCULATE INVOICE
function calculateInvoice() {

    let subtotal = 0;

    previewItems.innerHTML = "";

    const rows = itemTable.querySelectorAll("tr");

    rows.forEach((row, index) => {

        const description = row.querySelector(".itemDescription").value;

        const quantity = Number(
            row.querySelector(".itemQuantity").value
        ) || 0;

        const price = Number(
            row.querySelector(".itemPrice").value
        ) || 0;

        const lineTotal = quantity * price;

        subtotal += lineTotal;

        // UPDATE ITEM NUMBER AND LINE TOTAL
        row.querySelector(".itemNumber").textContent = index + 1;

        row.querySelector(".lineTotal").textContent =
            formatMoney(lineTotal);

        // CREATE INVOICE PREVIEW ROW
        const previewRow = document.createElement("tr");

        const values = [
            index + 1,
            description || "-",
            quantity,
            formatMoney(price),
            formatMoney(lineTotal)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            previewRow.appendChild(cell);
        });

        previewItems.appendChild(previewRow);

    });


    // CALCULATE VAT
    const vatPercentage = Number(vatRate.value) || 0;

    const vatAmount = subtotal * vatPercentage / 100;


    // CALCULATE GRAND TOTAL
    const grandTotal = subtotal + vatAmount;


    // DISPLAY TOTALS
    subtotalDisplay.textContent = formatMoney(subtotal);

    vatAmountDisplay.textContent = formatMoney(vatAmount);

    grandTotalDisplay.textContent = formatMoney(grandTotal);

    formGrandTotal.textContent = formatMoney(grandTotal);


    // UPDATE BUSINESS INFORMATION
    businessDisplay.textContent =
        businessName.value || "Your Business Name";

    addressDisplay.textContent =
        businessAddress.value || "Business Address";

    phoneDisplay.textContent =
        businessPhone.value || "Phone Number";

    emailDisplay.textContent =
        businessEmail.value || "Email Address";


    // UPDATE CUSTOMER INFORMATION
    displayCustomer.textContent =
        customerName.value || "Customer Name";

    customerAddressDisplay.textContent =
        customerAddress.value || "Customer Address";


    // UPDATE INVOICE DETAILS
    displayInvoiceNumber.textContent =
        invoiceNumber.value || "N/A";

    displayDate.textContent =
        invoiceDate.value || "N/A";

    displayVatRate.textContent = vatPercentage;

}


// UPDATE PREVIEW WHEN FORM DETAILS CHANGE
const formInputs = [
    businessName,
    businessAddress,
    businessPhone,
    businessEmail,
    customerName,
    customerAddress,
    invoiceNumber,
    invoiceDate,
    vatRate
];

formInputs.forEach(input => {
    input.addEventListener("input", calculateInvoice);
    input.addEventListener("change", calculateInvoice);
});


// PRINT INVOICE
printButton.addEventListener("click", function () {
    window.print();
});


// RESET FORM
document.getElementById("invoiceForm").addEventListener("reset", function () {

    setTimeout(function () {

        itemTable.innerHTML = "";

        for (let i = 0; i < 3; i++) {
            createItemRow();
        }

        calculateInvoice();

    }, 0);

});


// INITIAL CALCULATION
calculateInvoice();