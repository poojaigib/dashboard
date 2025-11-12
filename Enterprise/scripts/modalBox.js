const modal = document.getElementById('infoModal');
const btn = document.getElementById('infoBtn');
const span = document.querySelector('.close');
const tableBody = document.querySelector('#dataTable tbody');

btn.onclick = () => {
  modal.style.display = 'block';
};

span.onclick = () => {
  modal.style.display = 'none';
};

window.onclick = (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
};

contactData.forEach((row) => {
    const tr = document.createElement('tr');
    
    const column1 = document.createElement('td');
    column1.textContent = row.area;
    tr.appendChild(column1);
  
    const column2 = document.createElement('td');
    column2.textContent = row.schedule;
    tr.appendChild(column2);
  
    const pocColumn = document.createElement('td');
    if (row.poc.length > 0) {
      row.poc.forEach((name, i) => {
        const a = document.createElement('a');
        a.href = `https://teams.microsoft.com/l/chat/0/0?users=${row.emails[i]}`;
        a.textContent = name;
        a.target = '_blank';
        
        pocColumn.appendChild(a);
        if (i < row.poc.length - 1) pocColumn.appendChild(document.createTextNode(', ')); // Add comma separator
      });
    }
    tr.appendChild(pocColumn);
  
    const column4 = document.createElement('td');
    column4.textContent = row.duration;
    tr.appendChild(column4);
    
    tableBody.appendChild(tr);
  });
