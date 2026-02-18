const searchInp = document.getElementById('search-input');
const searchbtn = document.getElementById('searchbtn');
const resultDiv = document.getElementById('result');

// The innerHTML property in JavaScript is a powerful tool 
// for manipulating the HTML content
// within a specified element in the Document Object Model (DOM).
//  It allows developers to get the existing content 
//  as a string or replace it entirely with new HTML markup. 
// example: 
// You can use innerHTML to dynamically update web pages,
//  for example, to change text, add new elements, or 
//  clear existing content.

const HISTORY_KEY = 'github_search_history';
const MAX_HISTORY = 5;
function getHistory(){
    const history = localStorage.getItem(HISTORY_KEY);
    return history ? JSON.parse(history) :[];
}

function saveToHistory(username){
    let history = getHistory();

    history = history.filter(user => user.toLowerCase() !== username.toLowerCase());

    history.unshift(username);
    if(history.length > MAX_HISTORY){
        history = history.slice(0,MAX_HISTORY);
    }
    localStorage.setItem(HISTORY_KEY,JSON.stringify(history));
}
//  Display recent searches
function displayHistory() {
  const history = getHistory();
  const recentTagsDiv = document.getElementById('recentTags');
  
  if (history.length === 0) {
    recentTagsDiv.innerHTML = '<p style="color:#555570; font-size:12px;">No recent searches yet</p>';
    return;
  }
  
  recentTagsDiv.innerHTML = history.map(username => 
    `<button class="recent-tag" onclick="quickSearch('${username}')">${username}</button>`
  ).join('');
}

// Click a history button to search again
function quickSearch(username) {
  searchInp.value = username;
  searchUser();
}

searchbtn.addEventListener('click', searchUser);
// adding an event to the button using addevent listener method 
// in which it consists of 2 parameters
// (event, function of what you want to do after clicking )


//search user function
async function searchUser() {
    const username = searchInp.value.trim();
    // her trim() function removes the extra spaces  in the username
    if(username === ''){
        alert("please eneter a Username");
        return;
    }
    resultDiv.innnerHTML = '<p style="text-align:center; padding:40px;">Loading....</p>';
    
    try{
        const response = await fetch(`https://api.github.com/users/${username}`);
// wait until the github sends back data
//without await the code sends the data before it arrives.
        if(response.status === 404){
            resultDiv.innnerHTML = '<p class="error-msg">User not found. Try again.</p>';
            return;
        }

        //convert response to json
        const userData = await response.json();
        saveToHistory(username);
        displayHistory();

        // show the data in console
        console.log(userData);
        //NextStep: display this data
        displayProfile(userData);
    }
    //if internet fails or api breaks,the catch block runs.
    catch(error){
        resultDiv.innerHTML = '<p class= "error-msg">Something went wrong.Check your internet.</p>';
    }
}
// below function is pasted
function displayProfile(user) {
  const html = `
    <div class="profile-card">
      
      <div class="profile-top">
        <img src="${user.avatar_url}" alt="Avatar" />
        <div>
          <div class="profile-name">${user.name || user.login}</div>
          <div class="profile-login">@${user.login}</div>
          <div class="profile-bio">${user.bio || 'No bio available.'}</div>
        </div>
      </div>
      
      <div class="stats-row">
        <div class="stat-box">
          <div class="stat-number">${user.public_repos}</div>
          <div class="stat-label">Repos</div>
        </div>
        <div class="stat-box">
          <div class="stat-number">${user.followers}</div>
          <div class="stat-label">Followers</div>
        </div>
        <div class="stat-box">
          <div class="stat-number">${user.following}</div>
          <div class="stat-label">Following</div>
        </div>
        <div class="stat-box">
          <div class="stat-number">${user.public_gists}</div>
          <div class="stat-label">Gists</div>
        </div>
      </div>
      
    </div>
  `;
  
  resultDiv.innerHTML = html;
}
displayHistory();