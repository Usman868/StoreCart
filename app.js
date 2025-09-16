// StoreCart

function calculateProductTotal(price, quantity) {
    return Number(price * quantity);
}

var products = ["chicken","meat","beef"]
var productsPrice = [600,2200,1400]
var quantities =[]
var productTotals=[] 
var grandTotal = 0
for(var i=0 ; i<products.length ; i++){
  var eachProdQnty =  parseFloat(prompt("Price of " + products[i] + " per kg is " + productsPrice[i] + " enter quntity in kg" ))
  if(isNaN(eachProdQnty) || eachProdQnty < 0){
     eachProdQnty = 0; 
  };
  quantities.push(eachProdQnty);
  var eachProdTotals = calculateProductTotal(productsPrice[i],eachProdQnty)
  productTotals.push(eachProdTotals)
  grandTotal += eachProdTotals
}

// Output receipt to browser
document.write("<br><h2 align ='center'>Store Receipt</h2>");
document.write("<table  border='1' cellpadding='5' align ='center' ><tr><th>Product</th><th>Price per kg</th><th>Quantity (kg)</th><th>Total</th></tr>");
for (var i = 0; i < products.length; i++) {
    document.write("<tr>");
    document.write("<td>" + products[i] + "</td>");
    document.write("<td>" + productsPrice[i] + "</td>");
    document.write("<td>" + quantities[i] + "</td>");
    document.write("<td>" + productTotals[i] + "</td>");
    document.write("</tr>");
}
document.write("<tr><td colspan='3'><strong>Grand Total</strong></td><td><strong>" + grandTotal + "</strong></td></tr>");
document.write("</table>");
















