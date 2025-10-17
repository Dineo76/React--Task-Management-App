export function registerUser(user) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  }

  export function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    // it uses mapping(){mapping is for connecting, therefore here it connects email and password} the email hence it knows which email or password is needed.
    const user = users.find(u => u.email === email && u.password === password);    
    if (user) {
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      return true;
    }
    return false;
  }

  export function logoutUser() {
    localStorage.removeItem('loggedInUser');
  }
// double negation is for converting the booleaan to true(false+false=true )
  export function isLoggedIn() {
    return !!localStorage.getItem('loggedInUser');
  }

  export function getLoggedInUser() {
    return JSON.parse(localStorage.getItem('loggedInUser'));
  }