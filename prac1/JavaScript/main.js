document.addEventListener('DOMContentLoaded', function () {
    createTable(weapons, 'list');
    setSortSelects(weapons[0], document.getElementById('sort'));

    document.getElementById('btnFind').addEventListener('click', function () {
        sortClear('list', document.getElementById('sort'), weapons);
        filterTable(weapons, 'list', document.getElementById('filter'));
    });

    document.getElementById('btnClearFilter').addEventListener('click', function () {
        document.getElementById('filter').reset();
        sortClear('list', document.getElementById('sort'), weapons);
        clearTable('list');
        createTable(weapons, 'list');
    });

    document.getElementById('fieldsFirst').addEventListener('change', function () {
        changeNextSelect('fieldsFirst', 'fieldsSecond');
    });

    document.getElementById('fieldsSecond').addEventListener('change', function () {
        changeNextSelect('fieldsSecond', 'fieldsThird');
    });

    document.getElementById('btnSort').addEventListener('click', function () {
        sortTable('list', document.getElementById('sort'), weapons);
    });

    document.getElementById('btnSortClr').addEventListener('click', function () {
        document.getElementById('filter').reset();
        sortClear('list', document.getElementById('sort'), weapons);
    });
});

const createOption = (str, val) => {
    const item = document.createElement('option');
    item.text = str;
    item.value = val;
    return item;
};

const setSortSelect = (arr, sortSelect) => {
    sortSelect.append(createOption('Нет', 0));
    arr.forEach((item, index) => {
        sortSelect.append(createOption(item, index + 1));
    });
};

const setSortSelects = (data, dataForm) => {
    const head = Object.keys(data);
    const allSelect = dataForm.getElementsByTagName('select');
    for (const item of allSelect) {
        setSortSelect(head, item);
    }
    Array.from(allSelect).slice(1).forEach(select => select.disabled = true);
};

const changeNextSelect = (curSelectId, nextSelectId) => {
    const curSelect = document.getElementById(curSelectId);
    const nextSelect = document.getElementById(nextSelectId);
    const allSelects = Array.from(document.getElementById('sort').getElementsByTagName('select'));
    const nextIndex = allSelects.indexOf(nextSelect);

    // Сбрасываем все селекты начиная со следующего
    allSelects.slice(nextIndex).forEach(select => {
        select.disabled = true;
        select.value = 0;
    });

    if (curSelect.value != 0) {
        nextSelect.disabled = false;
        nextSelect.innerHTML = curSelect.innerHTML;
        const optToRemove = nextSelect.querySelector(`option[value="${curSelect.value}"]`);
        if (optToRemove) optToRemove.remove();
    }
};
