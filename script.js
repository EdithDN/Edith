const knop = document.querySelector("#knop");
	const tekst = document.querySelector("#tekst");

	knop.addEventListener("click", function () {
		tekst.textContent = "Je hebt op de knop geklikt!";
	});

	