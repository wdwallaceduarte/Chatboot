
const ChatInput = ({ newMessages, setNewMessages }) => {

  const [inputValue, setInputValue] = React.useState('');

  function saveInputValue(event) {
    setInputValue(event.target.value);
  }

  function sendMessage() {

    if(inputValue === ''){
      alert('Digite uma menssagem!');
      return;
    }

    setNewMessages([
      ...newMessages, {
        message: inputValue,
        sender: 'user',
        id: crypto.randomUUID()
      }, {
        message: Chatbot.getResponse(inputValue),
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    setInputValue('');
  }

  return (
    <div>
      <input
        placeholder='Send a message!'
        onChange={saveInputValue}
        value={inputValue}
        class="border shadow-xl rounded-md p-2"
      />
      <button onClick={sendMessage}
      className="bg-sky-500/50 shadow-xl rounded-md ml-4 p-2"
      >Send</button>
    </div>
  );
}
