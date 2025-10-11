function Changed(){
    document.getElementById('demo').innerHTML = "Content Changed!";
}

document.getElementById('btn').addEventListener('click', () => {
    Changed();
});

document.getElementById('text').innerText = "This is a simple full stack web application.";

document.getElementById('console').addEventListener('click', () => {
    alert('This text copied');
});