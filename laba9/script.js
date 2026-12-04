const data = {
    name: 'Каталог товаров',
    items: [
        {
            name: 'Мойки',
            items: [
                {
                    name: 'Ulgran',
                    items: [
                        { name: 'Мойка 1', items: [] },
                        { name: 'Мойка 2', items: [] }
                    ]
                },
                {
                    name: 'Vigo Mramor',
                    items: []
                },
                {
                    name: 'Handmade',
                    items: [
                        { name: 'Мойка 3', items: [] },
                        { name: 'Мойка 4', items: [] }
                    ]
                },
                {
                    name: 'Vigo Glass',
                    items: []
                }
            ]
        },
        {
            name: 'Фильтры',
            items: [
                {
                    name: 'Ulgran',
                    items: [
                        { name: 'Фильтр 1', items: [] },
                        { name: 'Фильтр 2', items: [] }
                    ]
                },
                {
                    name: 'Vigo Mramor',
                    items: []
                }
            ]
        }
    ]
};

const list = document.getElementById('list-items');

function renderItem(item) {
    let html = '';

    if (item.items.length > 0) {

        html += '<div class="list-item" data-parent>';

        html += '<div class="list-item__inner">';

        html += '<img class="list-item__arrow" src="img/chevron-down.png" alt="Стрелка" data-open>';

        html += '<img class="list-item__folder" src="img/folder.png" alt="Папка">';

        html += '<span>' + item.name + '</span>';

        html += '</div>';

        html += '<div class="list-item__items">';

        for (let i = 0; i < item.items.length; i++) {
            html += renderItem(item.items[i]);
        }

        html += '</div>';

        html += '</div>';

    } else {

        html += '<div class="list-item">';

        html += '<div class="list-item__inner">';

        html += '<img class="list-item__folder" src="img/folder.png" alt="Папка">';

        html += '<span>' + item.name + '</span>';

        html += '</div>';

        html += '</div>';
    }

    return html;
}

list.innerHTML = renderItem(data);

list.addEventListener('click', function(event) {

    const arrow = event.target.closest('[data-open]');

    if (!arrow) {
        return;
    }

    const parent = arrow.closest('[data-parent]');

    parent.classList.toggle('list-item_open');

});