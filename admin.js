function selectSearch(text) {
  document.getElementById("searchInput").value = text;
  document.getElementById("searchResult").innerText = "";
}

function performSearch() {
  const query = document.getElementById("searchInput").value.trim();

  if (!query) {
    document.getElementById("searchResult").innerText =
      "Please enter a term to search.";
    return;
  }

  document.getElementById("searchResult").innerText =
    "Searching for: " + query;
}
