// Creates an action creator function for a given action type.
// E.g. const increment = MyCreateAction('counter/increment');
// Then increment(payload) returns { type: 'counter/increment', payload }.

export function MyCreateAction(type){

    // The action creator function
    function actionCreator(payload){
        return{type,payload};
    }

      // Attach the type to the function for reference (like Redux Toolkit does).

    actionCreator.type = type;
    return actionCreator;
}

// in redux action are plain obj with a type field (and optional payload) . return func that whenc alled produces such an action obj 

// we recieve mycreationslice and auto0generate the actionCreator 

