import { createStore } from 'redux';

// define reducer function
const reducerFn = (state=
    {currentInput : '', currentCategory : '',
    meatList : [], dairyList : [], fruitList : [], otherList : []},
    action) => {
    switch (action.type) {
        case 'UPDATE':
            return {
                currentInput : action.payload,
                currentCategory : state.currentCategory,
                meatList : state.meatList,
                dairyList : state.dairyList,
                fruitList : state.fruitList,
                otherList : state.otherList
            }
        case 'TOGGLE_MEAT':
            return {
                currentInput : state.currentInput,
                meatList : state.meatList.slice(0, action.index).concat({itemName : state.meatList[action.index].itemName, isChecked : !state.meatList[action.index].isChecked}).concat(state.meatList.slice(action.index+1,)),
                currentCategory : state.currentCategory,
                dairyList : state.dairyList,
                fruitList : state.fruitList,
                otherList : state.otherList
            };
        case 'TOGGLE_DAIRY':
            return {
                currentInput : state.currentInput,
                dairyList : state.dairyList.slice(0, action.index).concat({itemName : state.dairyList[action.index].itemName, isChecked : !state.dairyList[action.index].isChecked}).concat(state.dairyList.slice(action.index+1,)),
                currentCategory : state.currentCategory,
                meatList : state.meatList,
                fruitList : state.fruitList,
                otherList : state.otherList
            };
        case 'TOGGLE_FRUIT':
            return {
                currentInput : state.currentInput,
                fruitList : state.fruitList.slice(0, action.index).concat({itemName : state.fruitList[action.index].itemName, isChecked : !state.fruitList[action.index].isChecked}).concat(state.fruitList.slice(action.index+1,)),
                currentCategory : state.currentCategory,
                dairyList : state.dairyList,
                meatList : state.meatList,
                otherList : state.otherList
            };
        case 'TOGGLE_OTHER':
            return {
                currentInput : state.currentInput,
                otherList : state.otherList.slice(0, action.index).concat({itemName : state.otherList[action.index].itemName, isChecked : !state.otherList[action.index].isChecked}).concat(state.otherList.slice(action.index+1,)),
                currentCategory : state.currentCategory,
                dairyList : state.dairyList,
                fruitList : state.fruitList,
                meatList : state.meatList
            };
        case 'ADD_MEAT':
            return {
                meatList : state.meatList.concat({itemName : state.currentInput, isChecked : false}),
                currentInput : '',
                currentCategory : state.currentCategory,
                dairyList : state.dairyList,
                fruitList : state.fruitList,
                otherList : state.otherList
                };
        case 'ADD_DAIRY':
            return {
                dairyList : state.dairyList.concat({itemName : state.currentInput, isChecked : false}),
                currentInput : '',
                currentCategory : state.currentCategory,
                meatList : state.meatList,
                fruitList : state.fruitList,
                otherList : state.otherList
            };
        case 'ADD_FRUIT':
            return {
                fruitList : state.fruitList.concat({itemName : state.currentInput, isChecked : false}),
                currentInput : '',
                currentCategory : state.currentCategory,
                meatList : state.meatList,
                dairyList : state.dairyList,
                otherList : state.otherList
            };
        case 'ADD_OTHER':
            return {
                otherList : state.otherList.concat({itemName : state.currentInput, isChecked : false}),
                currentInput : '',
                currentCategory : state.currentCategory,
                meatList : state.meatList,
                dairyList : state.dairyList,
                fruitList : state.fruitList
            };
        case 'CHANGE_CATEGORY':
            return {
                currentInput : state.currentInput,
                currentCategory : action.payload,
                meatList : state.meatList,
                dairyList : state.dairyList,
                fruitList : state.fruitList,
                otherList : state.otherList
            };
        case 'REMOVE_MEAT':
            return {
                currentInput : state.currentInput,
                currentCategory : state.currentCategory,
                dairyList : state.dairyList,
                fruitList : state.fruitList,
                otherList : state.otherList,
                meatList : state.meatList.slice(0, action.index).concat(state.meatList.slice(action.index+1,))
            };
        case 'REMOVE_DAIRY':
            return {
                currentInput : state.currentInput,
                currentCategory : state.currentCategory,
                meatList : state.meatList,
                fruitList : state.fruitList,
                otherList : state.otherList,
                dairyList : state.dairyList.slice(0, action.index).concat(state.dairyList.slice(action.index+1,))
            };
        case 'REMOVE_FRUIT':
            return {
                currentInput : state.currentInput,
                currentCategory : state.currentCategory,
                dairyList : state.dairyList,
                meatList : state.meatList,
                otherList : state.otherList,
                fruitList : state.fruitList.slice(0, action.index).concat(state.fruitList.slice(action.index+1,))
            };
        case 'REMOVE_OTHER':
            return {
                currentInput : state.currentInput,
                currentCategory : state.currentCategory,
                dairyList : state.dairyList,
                fruitList : state.fruitList,
                meatList : state.meatList,
                otherList : state.otherList.slice(0, action.index).concat(state.otherList.slice(action.index+1,))
            };
        default:
            return state;
    }
}

// creating our redux store
const store = createStore(reducerFn);

export default store;