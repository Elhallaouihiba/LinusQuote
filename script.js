
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const mainBtn = document.getElementById('mainBtn');
const box1 = document.getElementById('box1');
const box2 = document.getElementById('box2');
const box3 = document.getElementById('box3');

async function fetchPhilosopher(name) {
    try {
        let searchUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name)}`;
        let res = await fetch(searchUrl);
        
        if (!res.ok) {
            searchUrl = `https://ar.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name)}`;
            res = await fetch(searchUrl);
        }
        
        if (!res.ok) throw new Error('Philosopher not found');
        
        const data = await res.json();
        
        if (data.thumbnail) {
            box1.innerHTML = `<img src="${data.thumbnail.source}" alt="${data.title}">`;
        } else {
            box1.innerHTML = `<p style="text-align:center;">No image available</p>`;
        }

        const sentences = data.extract.split('. ').slice(0, 3).join('. ');
        box2.innerHTML = `
            <p style="font-weight: bold; font-size: 16px; margin-bottom: 10px; border-bottom: 1px solid #000; padding-bottom: 5px;">${data.title}</p>
            <p style="font-size: 13px; line-height: 1.7;">${sentences}</p>
        `;

        box3.innerHTML = `
            <p style="font-weight: bold; font-size: 14px; margin-bottom: 8px;">About This Site</p>
            <p style="font-size: 12px; margin-bottom: 6px; line-height: 1.6;">
                This site is specialized in philosophers and philosophical quotes. If you need anything about philosophers you will find it here.
            </p>
            <p style="font-size: 12px; margin-bottom: 6px; line-height: 1.6;">
                Type the full name clearly. Do not type just one letter or unclear text to avoid errors.
            </p>
            <p style="font-size: 12px; line-height: 1.6;">
                The site contains images and ideas related to philosophers only.
            </p>
        `;

    } catch (error) {
        box1.innerHTML = `<p style="text-align:center; color: #d32f2f;">Error</p>`;
        box2.innerHTML = `
            <p style="font-weight: bold; border-bottom: 1px solid #000; padding-bottom: 5px;">${name}</p>
            <p style="font-size: 13px;">Philosopher not found. Make sure to type the full name in English or Arabic.</p>
        `;
        box3.innerHTML = `
            <p style="font-weight: bold; font-size: 14px; margin-bottom: 8px;">About This Site</p>
            <p style="font-size: 12px; line-height: 1.6;">
                Site specialized in philosophers and quotes. Search in English or Arabic to display the philosopher's image and a brief about their thought.
            </p>
        `;
    }
}

function handleSearch() {
    const philosopherName = searchInput.value.trim();
    if (philosopherName) {
        fetchPhilosopher(philosopherName);
    }
}

searchBtn.addEventListener('click', handleSearch);
mainBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

fetchPhilosopher('John Rawls');