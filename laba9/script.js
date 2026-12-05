if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

function init() {

    const data = {
        name: 'Каталог товаров',
        items: [
            {
                name: 'Мойки',
                items: [
                    {
                        name: 'Ulgran',
                        items: [
                            { name: 'Smth', items: [] },
                            { name: 'Smth', items: [] }
                        ]
                    },
                    {
                        name: 'Vigro Mramor',
                        items: []
                    },
                    {
                        name: 'Handmade',
                        items: [
                            { name: 'Smth', items: [] },
                            { name: 'Smth', items: [] }
                        ]
                    },
                    {
                        name: 'Vigro Glass',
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
                            { name: 'Smth', items: [] },
                            { name: 'Smth', items: [] }
                        ]
                    },
                    {
                        name: 'Vigro Mramor',
                        items: []
                    }
                ]
            }
        ]
    };

    function renderItem(item) {

        if (item.items.length > 0) {

            let children = '';

            for (let i = 0; i < item.items.length; i++) {
                children += renderItem(item.items[i]);
            }

            return `
                <div class="list-item list-item_open" data-parent>
                    <div class="list-item__inner">
                        <img class="list-item__arrow" src="img/chevron-down.png" alt="Стрелка" data-open>
                        <img class="list-item__folder" src="img/folder.png" alt="Папка">
                        <span>${item.name}</span>
                    </div>

                    <div class="list-item__items">
                        ${children}
                    </div>
                </div>
            `;

        } else {
            return renderChildren(item);
        }
    }

    function renderChildren(item) {

        return `
            <div class="list-item">
                <div class="list-item__inner">
                    <img class="list-item__folder" src="img/folder.png" alt="Папка">
                    <span>${item.name}</span>
                </div>
            </div>
        `;
    }

    const container = document.getElementById('list-items');

    container.innerHTML = renderItem(data);

    container.addEventListener('click', function(event) {

        const arrow = event.target.closest('[data-open]');

        if (!arrow) {
            return;
        }

        const parent = arrow.closest('[data-parent]');

        parent.classList.toggle('list-item_open');

    });

}