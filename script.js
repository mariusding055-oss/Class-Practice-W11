let cats = [
	"tabby",
	"lulu",
	"kitty",
	"minnow"
];

let catImages = [
	"1cat.jpg",
	"2cat.jpg",
	"3cat.jpg",
	"4cat.jpg"
];

let catIndex = 0;

function showCat() {
	output.textContent = cats[catIndex];
	catImage.src = catImages[catIndex];
	catImage.alt = cats[catIndex];
	catImage.hidden = false;
}

function nextCat() {
	catIndex++;

	if (catIndex >= cats.length) {
		catIndex = 0;
	}

	showCat();
}

function prevCat() {
	catIndex--;

	if (catIndex < 0) {
		catIndex = cats.length - 1;
	}

	showCat();
}