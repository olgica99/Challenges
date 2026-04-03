// 3. Write a class using a constructor, which will describe an email message.
// A method for displaying the entire message on the screen should be
// implemented in it (via alert).
// Each message has From, To, Subject and Message.
// Then instantiate an object based on the previous one, in which these
// parameters will be entered through prompts.
// Design a page, with fields for email .With the help of the object, display
// all the information from the object in the appropriate fields in the form
// for sending an email.


let messageFrom = prompt('This message is from'),
    messageTo = prompt('This message is to'),
    messageSubject = prompt('Enter the subject'),
    messageContent = prompt('Write your message'),
    sender = document.querySelector('#from'),
    recipient = document.querySelector('#to'),
    subject = document.querySelector('#subject'),
    messageText = document.querySelector('#message')


class Message {
    constructor(_from, _to, _subject, _content) {
        this.from = _from,
        this.to = _to,
        this.subject = _subject,
        this.content = _content
    }

    printMessage() {
        alert(`This message is from: ${this.from} To: ${this.to} The Subject is: ${this.subject} The message is: ${this.content}`)
        sender.value = `${this.from}`
        recipient.value = `${this.to}`
        subject.value = `${this.subject}`
        messageText.value = `${this.content}`
    }
};

const result = new Message(messageFrom, messageTo, messageSubject, messageContent);
result.printMessage();


