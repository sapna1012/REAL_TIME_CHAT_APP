 const socket = io('http://localhost:3300'); 

const form = document.getElementById('send-container');
const messageInput = document.getElementById('messageInp');
const messageContainer = document.querySelector('.container');

const audio = new Audio('ting.mp3');

const append = (message, position) => {
    console.log("Appending message:", message);
    const messageElement = document.createElement('div');

    const timestamp = new Date();
    const hours = timestamp.getHours().toString().padStart(2, '0');
    const minutes = timestamp.getMinutes().toString().padStart(2, '0');
    const timeString = `${hours}:${minutes}`;

    messageElement.innerHTML = `
    <div class="msg-text">${message}</div>
    <div class="timestamp">${timeString}</div>
`;
    
    // messageElement.innerHTML = `${message} <span class="container1">${timeString}</span>`;
    messageElement.classList.add('message');
    messageElement.classList.add(position);
    messageContainer.append(messageElement);
    if(position == 'left'){
        audio.play();
    }
};

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = messageInput.value;
    append(`<b>You:</b> ${message}`, 'right');
    socket.emit('send', message);
    messageInput.value = '';
});

const name = prompt("Enter your name to join");
socket.emit('new-user-joined', name);

socket.on('user-joined', name => {
    append(`${name} joined the chat`, 'right');
});

socket.on('receive', data =>{
       append(`<b>${data.name} </b>: ${data.message} `,'left')
    })

socket.on('left', name => {
    append(`${name} left the chat`, 'left');
});
