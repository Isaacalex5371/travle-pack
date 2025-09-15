
import { useState } from "react";
const initalItem=[
{
id:1, description: "passports", quantity: 2 , packed: true},
{
id:2, description: "sunglasses", quantity: 1 , packed: false},
{
id:3, description: "toothbrush", quantity: 1 , packed: false}
]

function App() {
  return (
    <div className="app">
      <Logo />
      <Form />
      <Packlist />
      <Stats />
    </div>
  );
}
function Logo(){

  return (
    <h1 className=""> 🌴 Far Away 💼</h1>
  )
  
}

function Form(){
const [description,setdescription] = useState("");
const [quantity,setquantity] = useState(1);

function handleSubmit(e){
  e.preventDefault();

  if(!description) return;
  const  newpacked= { id: Date.now(), description,quantity,packed: false};
  console.log(newpacked);
  setdescription("");
  setquantity(1);

}

  return (
  <form className="add-form">
    <h3> what do you need for you trip</h3>
    <select value={quantity} onChange={e=> setquantity(parseInt(e.target.value))}>
      {Array.from({length:20},(_,i)=>i+1).map((num)=>
      <option value={num} key={num}>{num}</option>)}
    </select>
    <input type="text" placeholder="item..." value={description} onChange={(e)=> setdescription(e.target.value)} />
    <button type="submit" onClick={handleSubmit}>Add</button>
  </form>
  )
}
function Packlist(){
  return (
 <div className="list">
  <ul >
    {initalItem.map((item)=>
      <Item item={item} key={item.id}></Item>
    )}
  </ul> </div>)

}
function Item({item}){
  return (
  <div>
    <span style={{textDecoration:item.packed ? "line-through":"none"}}>{item.quantity} {item.description}</span> <button style={{background:"none"}}>❌</button>


  </div>)
}

function Stats(){
  return(
    <footer className="stats">
      <em>
        you have X item , you pack X (X%)
      </em>
    </footer>
  )

}


export default App;
