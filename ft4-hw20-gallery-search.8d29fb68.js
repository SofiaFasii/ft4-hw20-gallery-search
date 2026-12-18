let e=document.getElementById("search-form"),t=document.querySelector('input[name="query"]'),a=document.querySelector(".gallery"),s=document.querySelector(".container"),i=1,o="",r=!1;e.addEventListener("submit",async e=>{e.preventDefault(),i=1,a.innerHTML="",(o=t.value.trim())&&await c()});let c=async()=>{if(!r&&o){r=!0;try{let e;e=(await (async(e,t)=>{try{let a=await fetch(`https://pixabay.com/api/?image_type=photo&orientation=horizontal&q=${e}&page=${t}&per_page=12&key=57280664-73e0c70a0e8748ccf6861f56f`);if(!a.ok)throw Error(a.status);return(await a.json()).hits}catch(e){console.log(e)}})(o,i)).map(e=>`
        <div class="photo-card">
            <img src="${e.webformatURL}" alt="${e.tags}" />
            <div class="stats">
                <p class="stats-item">
                    <i class="material-icons">thumb_up</i>
                    ${e.likes}
                </p>
                <p class="stats-item">
                    <i class="material-icons">visibility</i>
                    ${e.views}
                </p>
                <p class="stats-item">
                    <i class="material-icons">comment</i>
                    ${e.comments}
                </p>
                <p class="stats-item">
                    <i class="material-icons">cloud_download</i>
                    ${e.downloads}
                </p>
            </div>
        </div>
    `).join(""),a.insertAdjacentHTML("beforeend",e),i++}catch(e){console.log(e)}finally{r=!1}}};new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&c()})},{rootMargin:"100px"}).observe(s);
//# sourceMappingURL=ft4-hw20-gallery-search.8d29fb68.js.map
