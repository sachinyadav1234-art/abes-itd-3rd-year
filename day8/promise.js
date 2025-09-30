const printMessage=(msg)=>{document.writeln(msg);}
const Wait=(msg,sec)=>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            printMessage(msg);
            resolve();
        },sec)  
    })
}
      




const bookTicket=()=>{
    printMessage("Welcome")
    Wait("loin successful",300)
       .then(()=> Wait("no seat",3000))
       .then(()=> Wait("seat select Successful",3000))    
     .then(()=> Wait("Payment Successful",3000))
     .then(()=> Wait("Ticket seat Successfully",3000))
      .then(()=> Wait("Ticket booked Successfully",3000))
     .then(()=> printMessage("thank you visit again"))
      
    // Wait("loin successful",3000);
    // Wait("Payment Successful",3000);
    // Wait("Ticket seat Successfully",3000);
    // Wait("Ticket booked Successfully",3000);
    // printMessage("thank you visit again");
}