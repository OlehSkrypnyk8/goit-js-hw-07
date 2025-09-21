const categories = document.querySelector("#categories");
console.log("Number of categories:", categories.children.length);
const items = categories.querySelectorAll(".item");
items.forEach((item) => {
    const title = item.querySelector("h2").textContent;
    const elements = item.querySelectorAll("li").length;
    console.log("Category:", title);
    console.log("Elements:", elements);
});

