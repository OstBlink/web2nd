document.addEventListener('DOMContentLoaded', function() {
    createTable(buildings, 'list');

    document.getElementById('btnFind').addEventListener('click', function() {
        sortClear('list', document.getElementById('sort'), buildings);
        filterTable(buildings, 'list', document.getElementById('filter'));
    })

    document.getElementById('fieldsFirst').addEventListener('change', function() {
        changeNextSelect('fieldsFirst', 'fieldsSecond')
    })

    setSortSelects(buildings[0], document.getElementById('sort'))

    document.getElementById('btnSort').addEventListener('click', function() {
        sortTable('list', document.getElementById('sort'), buildings)
    })
    document.getElementById('btnSortClr').addEventListener('click', function() {
        sortClear('list', document.getElementById('sort'), buildings);
        filterTable(buildings, 'list', document.getElementById('filter'));
    })

    document.getElementById('btnClearFilter').addEventListener('click', function() {
        document.getElementById('filter').reset();
        sortClear('list', document.getElementById('sort'), buildings);
        clearTable('list');
        createTable(buildings, 'list');
    })

})

const createOption = (str, val) => {
    let item = document.createElement('option');
    item.text = str;
    item.value = val;
    return item;
}

const setSortSelect = (arr, sortSelect) => {
    sortSelect.append(createOption('Нет', 0));
    
    arr.forEach((item, index) => {
        sortSelect.append(createOption(item, index + 1));
    });
}

const setSortSelects = (data, dataForm) => {
    const head = Object.keys(data);
    const allSelect = dataForm.getElementsByTagName('select');

    for(const item of dataForm.elements){
        setSortSelect(head, item);
    }

    Array.from(allSelect).slice(1).forEach(select => select.disabled = true);
}

const changeNextSelect = (curSelectId, nextSelectId) => {
    let curSelect = document.getElementById(curSelectId);
    let nextSelect = document.getElementById(nextSelectId);

    nextSelect.disabled = false;
    nextSelect.innerHTML = curSelect.innerHTML;
    if (curSelect.value != 0) {
        nextSelect.remove(curSelect.value);
    } else {
        nextSelect.disabled = true;
    }
}   
