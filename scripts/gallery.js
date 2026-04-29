const images = [
    '../images/photo1.jpg',
    '../images/photo2.jpg',
    '../images/photo3.jpg',
    '../images/photo4.jpg'
];

const gallery = document.getElementById('gallery');

const modal = document.createElement('div');
modal.classList.add('modal');

const modalImg = document.createElement('img');
modal.appendChild(modalImg);

document.body.appendChild(modal);

images.forEach(src => {
    const img = document.createElement('img');
    img.src = src;

    img.addEventListener('click', () => {
        modalImg.src = src;
        modal.classList.add('active');
    });

    gallery.appendChild(img);
});

modal.addEventListener('click', () => {
    modal.classList.remove('active');
});