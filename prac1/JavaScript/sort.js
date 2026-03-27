const createSortArr = (data) => {
    let sortArr = [];

    const sortSelects = data.getElementsByTagName('select');

    for (const item of sortSelects) {
        const keySort = item.value;
        if (keySort == 0) {
            break;
        }
        const desc = document.getElementById(item.id + 'Desc').checked;
        sortArr.push(
            {
                column: keySort - 1,
                direction: desc
            }
        );
    }
    return sortArr;
};

const sortTable = (idTable, formData, originalData) => {

    const sortArr = createSortArr(formData);
    let table = document.getElementById(idTable);

    if (sortArr.length === 0) {
        clearTable(idTable);
        createTable(originalData, idTable);
        return;
    }

    const keys = Object.keys(originalData[0]);
    const numericColumns = new Set(
        keys.map((key, i) => typeof originalData[0][key] === 'number' ? i : -1).filter(i => i !== -1)
    );

    let tbody = table.querySelector('tbody');
    let rowData = Array.from(tbody.rows);

    rowData.sort((first, second) => {
        for (let { column, direction } of sortArr) {
            const firstCell = first.cells[column].innerHTML;
            const secondCell = second.cells[column].innerHTML;
            const isNumeric = numericColumns.has(column);
            const comparison = isNumeric
                ? parseFloat(firstCell) - parseFloat(secondCell)
                : firstCell.localeCompare(secondCell);

            if (comparison !== 0) {
                return (direction ? -comparison : comparison);
            }
        }
        return 0;
    });

    let newTbody = document.createElement('tbody');
    rowData.forEach(item => newTbody.append(item));
    tbody.replaceWith(newTbody);
}

const sortClear = (idTable, formData, originalData) => {
    // сбрасываем форму: чекбоксы и селекты
    const selects = formData.getElementsByTagName('select');
    const checkboxes = formData.getElementsByTagName('input');

    Array.from(checkboxes).forEach(cb => cb.checked = false);
    Array.from(selects).forEach((select, i) => {
        select.value = 0;
        if (i !== 0) select.disabled = true;
    });

    // восстанавливаем таблицу
    clearTable(idTable);
    createTable(originalData, idTable);
}
