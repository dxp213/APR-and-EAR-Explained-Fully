// This is crucial as it gives the website's CSS life by making everything interactive. //
const graphButton = document.querySelector('#graph-button');
const graph = document.querySelector('#graph');

function toggleGraph() {
  graph.hidden = !graph.hidden;
  graphButton.setAttribute('aria-expanded', String(!graph.hidden));
  graphButton.textContent = graph.hidden ? 'Show graph' : 'Hide graph';
}
// ChatGPT helped me to understand how to write buttons and put graphs in CSS that will work with JS. It did not personally write the code here. //

if (graphButton && graph) {
  graph.hidden = true;
  graphButton.hidden = false;
  graphButton.addEventListener('click', toggleGraph);
  
}
