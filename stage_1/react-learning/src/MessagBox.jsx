/*
import { useState } from "react";
import MessageInput from "./MessageInput";
import MessageDisplay from "./MessageDisplay";

function MessageBox() {
  const [message, setMessage] = useState("");

  return (
    <div>
      <h2>Message Box System</h2>

      <MessageInput onMessageChange={setMessage} />

      <MessageDisplay message={message} />
    </div>
  );
}

export default MessageBox;


*/

import { useState } from "react";
import MessageInput from "./MessageInput";
import MessageDisplay from "./MessageDisplay";

function MessageBox(){

    const[message, setMessage] = useState("");

    return(
        <div>
            <h2>Message Box System</h2>
            <MessageInput onMessageChange={setMessage} />
            <MessageDisplay message={message} />
        </div>
    );
}

export default MessageBox;
