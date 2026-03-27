const correspond = {
    "Название": "name",
    "Калибр": ["caliberFrom", "caliberTo"],
    "Страна": "country",
    "Год": ["yearFrom", "yearTo"],
    "Минимальная стоимость": ["priceFrom", "priceTo"],
    "Максимальная стоимость": ["priceFrom", "priceTo"]
};

const dataFilter = (dataForm) => {
    let dictFilter = {};
    for (const item of dataForm.elements) {
        let valInput = item.value;
        if (item.type === "text" || item.tagName === "SELECT") {
            valInput = valInput.toLowerCase();
        } else if (item.type === "number") {
            valInput = parseFloat(valInput);
            if (isNaN(valInput)) valInput = item.id.includes("To") ? Infinity : -Infinity;
        }
        dictFilter[item.id] = valInput;
    }
    return dictFilter;
};

const filterTable = (data, idTable, dataForm) => {
    const datafilter = dataFilter(dataForm);

    const tableFilter = data.filter(item => {
        let result = true;

        result &&= item["Название"].toLowerCase().includes(datafilter["name"] ?? "");

        if (datafilter["country"] && datafilter["country"] !== "нет" && datafilter["country"] !== "") {
            result &&= item["Страна"].toLowerCase() === datafilter["country"];
        }

        result &&= item["Калибр"] >= (datafilter["caliberFrom"] ?? -Infinity) && item["Калибр"] <= (datafilter["caliberTo"] ?? Infinity);

        result &&= item["Год"] >= (datafilter["yearFrom"] ?? -Infinity) && item["Год"] <= (datafilter["yearTo"] ?? Infinity);

        result &&= item["Минимальная стоимость"] >= (datafilter["priceFrom"] ?? -Infinity) && item["Максимальная стоимость"] <= (datafilter["priceTo"] ?? Infinity);

        return result;
    });

    clearTable(idTable);
    createTable(tableFilter, idTable);
};
