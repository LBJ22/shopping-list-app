import './App.css';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
// font awesome stuff
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faCircle, faCircleCheck, faCircleXmark, faDrumstickBite, faCow, faCarrot, faCookieBite } from '@fortawesome/free-solid-svg-icons';


function CategoryContainer () {

  const dispatch = useDispatch();

  const switchCategory = (category) => {
    // remove chosen category from all buttons
    const categoryButtons = document.querySelectorAll('.category-button');
    categoryButtons.forEach(button => {
      button.classList.remove('chosen-category');
    });

    // add chosen category to the button been clicked
    const thisButton = document.getElementById(category);
    thisButton.classList.add('chosen-category');

    // send a dispatch to the redux store to change the value of the current category
    dispatch({type : 'CHANGE_CATEGORY', payload : category});
  }

  return (
    <div className="category-container">
      <button className="category-button" id="meat" onClick={(e) => switchCategory(e.target.id)}>Meat & Fish <FontAwesomeIcon icon={faDrumstickBite} /></button>
      <button className="category-button" id="dairy" onClick={(e) => switchCategory(e.target.id)}>Dairy <FontAwesomeIcon icon={faCow} /></button>
      <button className="category-button" id="fruit" onClick={(e) => switchCategory(e.target.id)}>Fruit & Veg <FontAwesomeIcon icon={faCarrot} /></button>
      <button className="category-button" id="other" onClick={(e) => switchCategory(e.target.id)}>Other <FontAwesomeIcon icon={faCookieBite} /></button>
    </div>
  )
}

function InputContainer () {

  const currentInput = useSelector((state) => state.currentInput);
  const currentCategory = useSelector((state) => state.currentCategory);
  const dispatch = useDispatch();

  // arrow function for updating the current input value
  const updateInput = (event) => {
    const text = event.target.value;
    dispatch({
      type : 'UPDATE',
      payload : text
    });
  }

  // arrow function for adding an item to the list
  const addItem = () => {
    // logic for which category we have chosen
    switch(currentCategory) {
      case 'meat':
        dispatch({type : 'ADD_MEAT'});
        break;
      case 'dairy':
        dispatch({type : 'ADD_DAIRY'});
        break;
      case 'fruit':
        dispatch({type : 'ADD_FRUIT'});
        break;
      case 'other':
        dispatch({type : 'ADD_OTHER'});
        break;
      default:
        break;
    } 
  }

  return (
    <div id="input-container" className="input-container">
      <input type="text" id="item-input" placeholder="Add an item..." value={currentInput} onChange={updateInput} />
      <button id="add-btn" onClick={addItem}><FontAwesomeIcon icon={faPlus} className="plus-icon" /></button>
    </div>
  )
}

function ListContainer () {

  const meatList = useSelector((state) => state.meatList);
  const dairyList = useSelector((state) => state.dairyList);
  const fruitList = useSelector((state) => state.fruitList);
  const otherList = useSelector((state) => state.otherList);
  const currentCategory = useSelector((state) => state.currentCategory);
  const dispatch = useDispatch();

  // toggle checkbox function
  const toggleCheckbox = (index) => {
    // logic in here for which type of category we have chosen
    switch(currentCategory) {
      case 'meat':
        dispatch({type : 'TOGGLE_MEAT', index : index});
        break;
      case 'dairy':
        dispatch({type : 'TOGGLE_DAIRY', index : index});
        break;
      case 'fruit':
        dispatch({type : 'TOGGLE_FRUIT', index : index});
        break;
      case 'other':
        dispatch({type : 'TOGGLE_OTHER', index : index});
        break;
      default:
        break;
    }
  };

  // remove item function
  const removeItem = (index) => {
    switch(currentCategory) {
      case 'meat':
        dispatch({type : 'REMOVE_MEAT', index : index});
        break;
      case 'dairy':
        dispatch({type : 'REMOVE_DAIRY', index : index});
        break;
      case 'fruit':
        dispatch({type : 'REMOVE_FRUIT', index : index});
        break;
      case 'other':
        dispatch({type : 'REMOVE_OTHER', index : index});
        break;
      default:
        break;
    }
  }

  // for each item in the shopping list - create a list element
  let listItems = [];
  switch(currentCategory) {
    case 'meat':
      listItems = meatList.map((item, index) => 
      item.isChecked ? 
      <li className="list-items" key={index} style={{opacity : 0.4}}><FontAwesomeIcon icon={faCircleCheck} className="checkbox" onClick={() => toggleCheckbox(index)} /> {item.itemName} <FontAwesomeIcon icon={faCircleXmark} className="remove-icon" onClick={() => removeItem(index)} /> </li> :
      <li className="list-items" key={index}><FontAwesomeIcon icon={faCircle} className="checkbox" onClick={() => toggleCheckbox(index)} /> {item.itemName} <FontAwesomeIcon icon={faCircleXmark} className="remove-icon" onClick={() => removeItem(index)} /> </li>
      );
      break;
    case 'dairy':
      listItems = dairyList.map((item, index) => 
      item.isChecked ? 
      <li className="list-items" key={index} style={{opacity : 0.4}}><FontAwesomeIcon icon={faCircleCheck} className="checkbox" onClick={() => toggleCheckbox(index)} /> {item.itemName} <FontAwesomeIcon icon={faCircleXmark} className="remove-icon" onClick={() => removeItem(index)} /> </li> :
      <li className="list-items" key={index}><FontAwesomeIcon icon={faCircle} className="checkbox" onClick={() => toggleCheckbox(index)} /> {item.itemName} <FontAwesomeIcon icon={faCircleXmark} className="remove-icon" onClick={() => removeItem(index)} /> </li>
      );
      break;
    case 'fruit':
      listItems = fruitList.map((item, index) => 
      item.isChecked ? 
      <li className="list-items" key={index} style={{opacity : 0.4}}><FontAwesomeIcon icon={faCircleCheck} className="checkbox" onClick={() => toggleCheckbox(index)} /> {item.itemName} <FontAwesomeIcon icon={faCircleXmark} className="remove-icon" onClick={() => removeItem(index)} /> </li> :
      <li className="list-items" key={index}><FontAwesomeIcon icon={faCircle} className="checkbox" onClick={() => toggleCheckbox(index)} /> {item.itemName} <FontAwesomeIcon icon={faCircleXmark} className="remove-icon" onClick={() => removeItem(index)} /> </li>
      );
      break;
    case 'other':
      listItems = otherList.map((item, index) => 
      item.isChecked ? 
      <li className="list-items" key={index} style={{opacity : 0.4}}><FontAwesomeIcon icon={faCircleCheck} className="checkbox" onClick={() => toggleCheckbox(index)} /> {item.itemName} <FontAwesomeIcon icon={faCircleXmark} className="remove-icon" onClick={() => removeItem(index)} /> </li> :
      <li className="list-items" key={index}><FontAwesomeIcon icon={faCircle} className="checkbox" onClick={() => toggleCheckbox(index)} /> {item.itemName} <FontAwesomeIcon icon={faCircleXmark} className="remove-icon" onClick={() => removeItem(index)} /> </li>
      );
      break;
    default:
      break;
  }

  return (
    <ul id="shopping-list-container" className="shopping-list-container">
      {/* logic has already been done in creating listItems */}
      {listItems}
    </ul>
  )
}

function App() {
  return (
    <div className="app-container">
      <CategoryContainer />
      <InputContainer />
      <ListContainer />
    </div>
  );
}

export default App;