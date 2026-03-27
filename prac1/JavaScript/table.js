const createTable = (data, idTable) => {
    if (!data || data.length === 0) return;
    const table = document.getElementById(idTable);
    const header = Object.keys(data[0]);

    const headerRow = createHeaderRow(header);
    table.append(headerRow);

    const bodyRows = createBodyRows(data);
    table.append(bodyRows);
}

const createHeaderRow = (headers) => {
    const tr = document.createElement('tr');
    headers.forEach(header => {
        const th = document.createElement('th');
        th.innerHTML = header;
        tr.append(th);
    });

    return tr;
}

const createBodyRows = (rows) => {
    const tbody = document.createElement('tbody');
    rows.forEach(row => {
        const tr = document.createElement('tr');
        Object.values(row).forEach(value => {
            const td = document.createElement('td');
            td.innerHTML = value;
            tr.append(td);
        })
        tbody.append(tr);
    });
    

    return tbody;
}

const clearTable = (idTable) => {
    document.getElementById(idTable).innerHTML = '';
}