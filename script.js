// Ajoute un produit dans la facture
function addRow() {
  const tableBody = document.getElementById("tableBody");
  const imageInput = document.getElementById("imageInput");
  const productName = document.getElementById("productName").value;
  const quantity = parseInt(document.getElementById("quantity").value) || 0;
  const price = parseFloat(document.getElementById("price").value) || 0;

  const row = document.createElement("tr");
  row.classList.add("item-row");

  const imageCell = document.createElement("td");
  const img = document.createElement("img");
  img.src = URL.createObjectURL(imageInput.files[0]);
  img.alt = "Produit";
  img.classList.add("product-image");
  imageCell.appendChild(img);

  const nameCell = document.createElement("td");
  nameCell.textContent = productName;
  nameCell.classList.add("product-name");

  const quantityCell = document.createElement("td");
  quantityCell.textContent = quantity;
  quantityCell.classList.add("quantite");

  const priceCell = document.createElement("td");
  priceCell.textContent = price.toFixed(2);
  priceCell.classList.add("prix");

  const subtotalCell = document.createElement("td");
  subtotalCell.textContent = (quantity * price).toFixed(2);
  subtotalCell.classList.add("sous-total");

  row.appendChild(imageCell);
  row.appendChild(nameCell);
  row.appendChild(quantityCell);
  row.appendChild(priceCell);
  row.appendChild(subtotalCell);

  tableBody.appendChild(row);

  calculerTotal();
}

// Calcule le total général
function updateTotalGeneral() {
  let totalGeneral = 0;
  const totalCells = document.querySelectorAll(".lineTotal"); // classe de tes cellules de total ligne

  totalCells.forEach(cell => {
      const value = cell.innerText.replace(/\s/g, ''); // supprime les espaces
      const number = parseFloat(value) || 0;
      totalGeneral += number;
  });

  document.getElementById("totalGeneral").innerText = totalGeneral.toLocaleString() + " CFA";
}

// Appelle cette fonction après avoir mis à jour les sous-totaux
updateTotalGeneral();





// Téléchargement PDF
function downloadPDF() {
  const element = document.getElementById("invoice");

  const opt = {
    margin: [0.2, 0.2, 0.2, 0.2],
    filename: 'facture.pdf',
    image: { type: 'jpeg', quality: 1 },
    html2canvas: {
      scale: 3,
      useCORS: true,
      scrollY: 0,
      windowWidth: document.body.scrollWidth,
    },
    jsPDF: {
      unit: 'pt',
      format: 'a4',
      orientation: 'portrait'
    }
  };

  html2pdf().set(opt).from(element).toPdf().get('pdf').then(function (pdf) {
    const totalPages = pdf.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFontSize(10);
      pdf.text(
        `Page ${i} / ${totalPages}`,
        pdf.internal.pageSize.width - 60,
        pdf.internal.pageSize.height - 20
      );
    }
  }).save();
}
