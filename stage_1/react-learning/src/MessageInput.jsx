/*
function MessageInput({ onMessageChange }) {
    return (
      <div>
        <textarea
          placeholder="Type your message…"
          onChange={(e) => onMessageChange(e.target.value)}
        ></textarea>
      </div>
    );
  }
  
  export default MessageInput;

*/
function MessageInput({ onMessageChange }){

    return(
        <div>
            <h2>Message</h2>
            <textarea onChange={(e)=> onMessageChange(e.target.value)}></textarea>
        </div>
    );
}

export default MessageInput;