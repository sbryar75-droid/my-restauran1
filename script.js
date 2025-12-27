// لیستی خواردنەکان (دەتوانی خواردنی تر لێرە زیاد بکەیت)
const foods = [
    { name: "پیتزای گۆشت", price: "8,500 د.ک", img: "https://via.placeholder.com/300x200?text=Pizza" },
    { name: "کبابی کوردی", price: "12,000 د.ک", img: "https://via.placeholder.com/300x200?text=Kebab" },
    { name: "بەرگر", price: "6,000 د.ک", img: "https://via.placeholder.com/300x200?text=Burger" }
];

const container = document.getElementById('menuContainer');
const searchInput = document.getElementById('searchInput');

// فەرمانێک بۆ نیشاندانی خواردنەکان
function displayFoods(items) {
    container.innerHTML = "";
    items.forEach(food => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${food.img}" alt="${food.name}">
            <h3>${food.name}</h3>
            <p style="color: green; font-weight: bold;">${food.price}</p>
        `;
        
        // کلیک بۆ بینینی وێنەی گەورە
        card.onclick = () => {
            const modal = document.getElementById("myModal");
            const modalImg = document.getElementById("img01");
            modal.style.display = "block";
            modalImg.src = food.img;
        };
        
        container.appendChild(card);
    });
}

// کارپێکردنی گەڕان
searchInput.addEventListener('input', (e) => {
    const term = e.target.value;
    const filtered = foods.filter(f => f.name.includes(term));
    displayFoods(filtered);
});

// داخستنی وێنە گەورەکە
document.querySelector('.close').onclick = () => {
    document.getElementById("myModal").style.display = "none";
};

// نیشاندانی خواردنەکان لە کاتی کردنەوەی سایتەکە
displayFoods(foods);