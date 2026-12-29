const SERVER_URL = "http://FurMailer.localhost";

class User{
    constructor(id, name, tag){
        this._id_ = id;
        this._name_ = name;
        this._tag_ = tag;
        this._pfp_link_ = new String();
    }
    static fromJSON(json){
        let obj = JSON.parse(json);

        const BOT = new User(obj.id, obj.name, obj.tag);
        BOT._pfp_link_ = obj.pfp_link;

        return BOT;
    }
}

class Message{
    constructor(id, text, from){
        this._id_ = id;
        this._text_ = text;
        this._from_ = from; // User
        this._date_time_;
    }
}

class Chat{
    constructor(userME, user2){
        this._userME_ = userME;
        this._user2_ = user2;
        this._messages_ = [];
    }
}

const UserME = new User(0,"Глеб", "@justglebly");
const User1 = new User(1, "Юзер1", "@user1");
const User2 = new User(2, "User2", "@user2");

const chat1 = new Chat(UserME, User1);
const chat2 = new Chat(UserME, User2);
{
    chat1._messages_.push(new Message(0, "Привет", chat1._user2_));
    chat1._messages_.push(new Message(1, "Дада, привет", UserME));

    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));
    chat2._messages_.push(new Message(2, "АААА", chat2._user2_));

    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
    chat2._messages_.push(new Message(1, "Дада, привет", UserME));
}
const chats = {
    "0": chat1,
    "1": chat2
};
let currentChat;

function drawMessages(chat){
    const messages_box = document.getElementById("messages");
    messages_box.innerHTML = "";
    const fragment = document.createDocumentFragment();

    for(let message of chat._messages_){
        console.log(message);
        const newMessage = document.createElement("p");
        if(message._from_ === chat._userME_) {
            newMessage.classList = "message message-to";
            newMessage.innerText = message._text_;
            fragment.append(newMessage);
        }
        if(message._from_ === chat._user2_) {
            newMessage.classList = "message message-from";
            newMessage.innerText = message._text_;
            fragment.append(newMessage);
        }
        console.log(newMessage);
    }
    
    messages_box.append(fragment);
    updateShadow();
}
async function checkServer() {
    try {
        let response = await fetch(`${SERVER_URL}`);
        return response.ok;
    } catch (e) {
        return false;
    }
}


async function checkToken(token){
    let response = await fetch(`${SERVER_URL}/checkToken`, {method:"POST",body:token});
    let responsebody = await response.json();
    return responsebody.isValid;
}
async function getBot(token){
    let response = await fetch(`${SERVER_URL}/getBot`, {method:"POST",body:token});
    let responsebody = JSON.stringify(await response.json());
    return User.fromJSON(responsebody);
}


function openChatByUserId(userId) {
    const selectedChat = chats[userId];
    if (selectedChat) {
        drawMessages(selectedChat);
    } else {
        document.getElementById("messages").innerHTML = "";
    }
}
function setup() {

    const checkedRadio = document.querySelector('input[name="user"]:checked');
    if (checkedRadio) {
        openChatByUserId(checkedRadio.value);
    }
}

document.getElementById("users").addEventListener("change", (e) => {
    const radio = e.target.closest('input[type="radio"][name="user"]');
    if (!radio || !radio.checked) return;

    openChatByUserId(radio.value);
});

checkServer().then(isRunning => {
    if (!isRunning) {
        alert("Server is not running, please open start.bat file and do not close the console window");
    }
    else{
        setup();
    }
    
});
