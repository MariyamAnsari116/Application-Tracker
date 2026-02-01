const jobForm = document.getElementById('jobForm');
const jobList = document.getElementById('jobList');

// Load jobs from localStorage if available
let jobs = JSON.parse(localStorage.getItem('jobs')) || [];
jobs.forEach(job => addJobToList(job));

jobForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const company = document.getElementById('company').value;
  const position = document.getElementById('position').value;
  const status = document.getElementById('status').value;

  const job = { company, position, status };
  jobs.push(job);
  localStorage.setItem('jobs', JSON.stringify(jobs));

  addJobToList(job);

  // Clear form
  jobForm.reset();
});

function addJobToList(job) {
  const li = document.createElement('li');
  li.innerHTML = `
    <span>${job.position} at ${job.company} — ${job.status}</span>
    <button onclick="deleteJob(this)">Delete</button>
  `;
  jobList.appendChild(li);
}

function deleteJob(button) {
  const li = button.parentElement;
  const text = li.querySelector('span').textContent;

  // Remove from jobs array
  jobs = jobs.filter(job => `${job.position} at ${job.company} — ${job.status}` !== text);
  localStorage.setItem('jobs', JSON.stringify(jobs));

  // Remove from DOM
  li.remove();
}
