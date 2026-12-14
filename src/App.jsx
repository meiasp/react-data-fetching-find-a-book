import "./App.css";
import {useState, useEffect} from "react";
import axios from "axios";

function App() {
  const [textInput,setTextInput] = useState("");
  const [bookList, setBooklist] = useState([]);

  useEffect(() => {
    let ignore = false;              // ธงของรอบนี้
  
    const getBook = async () => {
      const response = await axios.get(`https://openlibrary.org/search.json?q=${textInput}&limit=10`);
      if (!ignore) {                 // ยังเป็นรอบล่าสุดอยู่ไหม?
        setBooklist(response.data.docs || []);
      }
    };
  
    if (textInput !== "") {
      getBook();
    } else {
      setBooklist([]);
    }
  
    return () => {
      ignore = true;                 // พิมพ์ตัวใหม่ → รอบเก่าถูกยกธง ผลมาทีหลังก็ไม่ใช้
    };
  }, [textInput]);

  return <div className="App">
    <h1>Find a Book</h1>
    <input
    value={textInput}
    onChange={(e)=>setTextInput(e.target.value)}
    />
    <ul>
      {bookList.map((book)=>(
        <li key={book.key}>{book.title}</li>
      ))}
    </ul>
  </div>;
}

export default App;
