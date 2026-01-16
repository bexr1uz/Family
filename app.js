const mainRow = document.getElementById("mainRow");

const htmlTree = [
    {
        name: "HEAD",
        children: [
            { name: "title", children: [] },
            { name: "meta", children: [] },
            { name: "link", children: [] }
        ]
    },
    {
        name: "BODY",
        children: [
            { name: "div", children: [] },
            { name: "h1", children: [] },
            { name: "p", children: [] }
        ]
    }
];

document.getElementById("htmlBtn").addEventListener("click", () => {
    mainRow.innerHTML = "";

    const headBtn = document.createElement("button");
    headBtn.className = "node";
    headBtn.innerText = "HEAD";
    mainRow.appendChild(headBtn);

    const bodyBtn = document.createElement("button");
    bodyBtn.className = "node";
    bodyBtn.innerText = "BODY";
    mainRow.appendChild(bodyBtn);

    headBtn.addEventListener("click", () => {
        if (document.getElementById("HEAD-children")) return;

        const column = document.createElement("div");
        column.className = "child-column";
        column.id = "HEAD-children";

        htmlTree[0].children.forEach((child, index) => {
            const childBtn = document.createElement("button");
            childBtn.className = "node";
            childBtn.innerText = child.name;
            childBtn.style.animationDelay = `${index * 0.1}s`;
            column.appendChild(childBtn);
        });

        headBtn.parentElement.appendChild(column);
        column.style.left = headBtn.offsetLeft + "px";
    });

    bodyBtn.addEventListener("click", () => {
        if (document.getElementById("BODY-children")) return;

        const column = document.createElement("div");
        column.className = "child-column";
        column.id = "BODY-children";

        htmlTree[1].children.forEach((child, index) => {
            const childBtn = document.createElement("button");
            childBtn.className = "node";
            childBtn.innerText = child.name;
            childBtn.style.animationDelay = `${index * 0.1}s`;
            column.appendChild(childBtn);
        });

        bodyBtn.parentElement.appendChild(column);
        column.style.left = bodyBtn.offsetLeft + "px";
    });
});
