import './style.css'

//C
//R
//U
//D
//localStorage

//user enters note in input
//input is saved to local storage and displayed in list
//each item has an edit and delete btns

//notes array is looped through creating LI for each 
//new note gets added to notes array 
//new item in array displayed as LI
//notes = {
//   listItemContent: string;
//   id: string;
//   creationDate: number;
// };
//   notes.push({
//       content: textInput.value,
//       id: crypto.randomUUID(),
//       creationDate: Date.now(),
//     });
//use contructor to create note objects

const notes = [{
  content: "Hello World",
  id: 1,
  creationDate: "March 17, 2026"
},
{
  content: "How are you?",
  id: 2,
  creationDate: "March 18, 2026"
}];
function Note(content,id,creationDate) {
  this.content = content;
  this.id = id.Math.random() * 100;
  this.creationDate = creationDate.Date.now();
}
const note = new Note();

const saveNotes=()=>{
localStorage.setItem()
}

const addNotes = document.getElementById('list')
//TODO: bind inputed note to note.content
document.getElementById('addNote').addEventListener('click', addNote())
 const addNote=()=>{
  notes.push(note)
 }

 const displayNotes=()=>{
  notes.map((note, i) => addNotes.innerHTML= `<li>${Note.content}</li><button>Edit</button><button>Delete</button>`)
 }

  const editNotes=()=>{
  
 }

   const deleteNotes=()=>{
  
 }