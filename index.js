let sectionCards = document.querySelector(".section-cards");
console.log(sectionCards);


fetch("https://fakestoreapi.com/products")
.then((response) => response.json())
.then((products) => {
    products.forEach((product) => {
    sectionCards.innerHTML += `  <div class="card flex flex-col gap-3 border-2 border-gray-200 rounded-2xl px-4 py-4 w-full  bg-gray-200">
                <div class="img relative overflow-hidden rounded-2xl h-56 w-full">
                    <div class="icon absolute top-4 right-4 rounded-full bg-white px-3 py-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-balloon-heart-fill" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M8.49 10.92C19.412 3.382 11.28-2.387 8 .986 4.719-2.387-3.413 3.382 7.51 10.92l-.234.468a.25.25 0 1 0 .448.224l.04-.08c.009.17.024.315.051.45.068.344.208.622.448 1.102l.013.028c.212.422.182.85.05 1.246-.135.402-.366.751-.534 1.003a.25.25 0 0 0 .416.278l.004-.007c.166-.248.431-.646.588-1.115.16-.479.212-1.051-.076-1.629-.258-.515-.365-.732-.419-1.004a2 2 0 0 1-.037-.289l.008.017a.25.25 0 1 0 .448-.224l-.235-.468ZM6.726 1.269c-1.167-.61-2.8-.142-3.454 1.135-.237.463-.36 1.08-.202 1.85.055.27.467.197.527-.071.285-1.256 1.177-2.462 2.989-2.528.234-.008.348-.278.14-.386"/>
</svg>
                    </div>
                    <img src="${product.image}" alt="${product.title}" loading="lazy" class="w-full h-full object-contain">
                </div>
                <div class="title flex justify-between items-start gap-2">
                    <h2 class="font-semibold line-clamp-2 min-h-12 flex-1 min-w-0">${product.title}</h2>
                    <div class="rate flex gap-1 items-center shrink-0">
                    <div class="icon text-green-800">
                                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
  <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
</svg>
                    </div>
                    <span class="inline-block">${product.rating.rate}</span>
                    </div>
                </div>
                <p class="text-gray-500 line-clamp-3 min-h-18">${product.description.slice(0,100)}</p>
                <div class="ml flex gap-3 text-center items-center">
                    <div class="sml px-4 py-2 border border-gray-400 rounded-2xl">25 ML</div>
                    <div class="sml px-4 py-2 border border-gray-400 rounded-2xl">25 ML</div>
                    <div class="sml px-4 py-2 border border-green-800 bg-green-800 text-white rounded-2xl">25 ML</div>
                </div>
                <div class="price  flex justify-between items-center text-center">
                    <span class="inline-block font-bold text-2xl">${product.price}</span>
                    <div class="px-5 py-3 border-green-700 border-2 rounded-full text-green-700"><p>Add To Cart</p></div>
                </div>
            </div>` 
});
});

