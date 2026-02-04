// Helper function to increment user ID

function incrementalSalesManId(lastUserId) {
    const numberPart = parseInt(lastUserId.split('-')[1], 10);
    const nextNumber = (numberPart + 1).toString().padStart(6, '0');
    return `SM-${nextNumber}`;
  }

function incrementUserId(lastUserId) {
  const numberPart = parseInt(lastUserId.split('-')[1], 10);
  const nextNumber = (numberPart + 1).toString().padStart(6, '0');
  return `CUS-${nextNumber}`;
}


// Helper function to increment invoice number
function incrementProductNumber(product_number) {
    const prefix = product_number.slice(0, 5); // "ITM-"
    const number = parseInt(product_number.slice(6)); // "0000001" -> 1
    const incrementedNumber = number + 1;
    return `${prefix}${incrementedNumber.toString().padStart(6, '0')}`;
}

// Helper function to increment order/invoice number
function incrementOrderNumber(invoice_number) {
    const prefix = invoice_number.slice(0, 3); // "CO-"
    const number = parseInt(invoice_number.slice(5)); // "000001" -> 1
    const incrementedNumber = number + 1;
    return `${prefix}${incrementedNumber.toString().padStart(7, '0')}`;
}

module.exports = { incrementalSalesManId, incrementUserId, incrementProductNumber, incrementOrderNumber };