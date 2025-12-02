import { useState } from "react";

function Person() {
    const [person, setPerson] = useState({name: "Nasrin" , age:100});

    const handleIncreaseAge = () => {
      
        // const newPerson = {...person, age: person.age + 1};
        // setPerson(newPerson);

        setPerson({...person, age: person.age + 1});
        console.log(person)
        setPerson({...person, age: person.age + 1});
        console.log(person)

        setPerson((person) => {
            console.log("Before", person)
          return  { ...person, age: person.age + 1}
        })
        
        setPerson((person) => {
            console.log("Before1", person)
          return  { ...person, age: person.age + 1}
        })
    }
        console.log("Render", person)

    
const handleDecreaseAge = () => {
    setPerson((person) => {
        console.log("Before 1st", person);
        return { ...person, age: person.age - 1 };
    });

    setPerson((prevPerson) => {
        console.log("Before 2nd", prevPerson);
        return { ...prevPerson, age: prevPerson.age - 1 };
    });
};

    return (
        <>
        <h2>{person.name}</h2>
        <h2>{person.age}</h2>
        <button onClick={handleIncreaseAge}>Increase Age</button>
        <button onClick={handleDecreaseAge}>Decrease Age</button>
        </>
    )
}

export {Person};