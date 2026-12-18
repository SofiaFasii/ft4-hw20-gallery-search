import { fetchImages } from "./api/pixabayAPI";

const form = document.getElementById("search-form");
const input = document.querySelector('input[name="query"]');
const gallery = document.querySelector(".gallery");
const container = document.querySelector('.container')
let page = 1;
let word = ''
let isLoading = false

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    page = 1;
    gallery.innerHTML = "";
    word = input.value.trim();
    if (!word) return;
    await loadMore()
});
const renderImagesCard = (images) => {
    const markup = images.map((i) => (
        `
        <div class="photo-card">
            <img src="${i.webformatURL}" alt="${i.tags}" />
            <div class="stats">
                <p class="stats-item">
                    <i class="material-icons">thumb_up</i>
                    ${i.likes}
                </p>
                <p class="stats-item">
                    <i class="material-icons">visibility</i>
                    ${i.views}
                </p>
                <p class="stats-item">
                    <i class="material-icons">comment</i>
                    ${i.comments}
                </p>
                <p class="stats-item">
                    <i class="material-icons">cloud_download</i>
                    ${i.downloads}
                </p>
            </div>
        </div>
    `
    )).join("");
    gallery.insertAdjacentHTML("beforeend", markup);
};
const loadMore = async () => {
    if (isLoading || !word) return
    isLoading = true
    try {
        const images = await fetchImages(word, page)
        renderImagesCard(images)
        page++
    } catch (err) {
        console.log(err)
    } finally {
        isLoading = false
    }
}
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            loadMore(true)
        }
    })
}, {rootMargin: "100px",})
observer.observe(container)