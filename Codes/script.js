const GerarPdf = document.getElementById("GerarPdf");


GerarPdf.addEventListener("click", () => {
    
    const container = document.querySelector(".container");
    
    const options = {
        margin: [10, 10, 10, 10],
        filename: "Currículo.pdf",
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4", orientatiom: "portraid" },
    }
    
    html2pdf().set(options).from(container).save();
    
});