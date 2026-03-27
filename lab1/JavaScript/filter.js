const correspond = {
    "Название": "structure",
    "Тип": "category",
    "Страна": "country",
    "Город": "city",
    "Год": ["yearFrom", "yearTo"],
    "Высота": ["heightFrom", "heightTo"]
}

const dataFilter = (dataForm) => {
    let dictFilter = {};

    for (const item of dataForm.elements) {
        let valInput = item.value;

        if (item.type === "text") {
            valInput = valInput.toLowerCase();
        } else if (item.type === "number") {
            valInput = parseFloat(valInput);

            if (isNaN(valInput) && item.id.includes("From")) {
                valInput = -Infinity;
            } else if (isNaN(valInput) && item.id.includes("To")) {
                valInput = Infinity;
            }
        }
        dictFilter[item.id] = valInput;
    }
    return dictFilter;
}

const filterTable = (data, idTable, dataForm) =>{

    const datafilter = dataFilter(dataForm);

    let tableFilter = data.filter(item => {
        let result = true;
        Object.entries(item).map(([key, val]) => {
            if (typeof val == 'string') {
                result &&= val.toLowerCase().includes(datafilter[correspond[key]])
            } else if (typeof val == 'number') {
                const [fromKey, toKey] = correspond[key];
                result &&= val >= datafilter[fromKey] && val <= datafilter[toKey];
            }
        });
        return result;
    });

    clearTable(idTable);
    createTable(tableFilter, idTable);
}
