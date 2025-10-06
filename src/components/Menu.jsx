import React from 'react'

const dishes = [
    { name: "Dosa", desc:"This is dish made using Rice Batter . This is served along with sambar, chutney and a vada. The food is served and enjoyed by peoples all over india" },
    { name: "Sadya", desc:"This is dish with rice and a variety of curries . In a standard sadhya it includes 15 different curries, payasam and small snacks like banana chips. It mainly served in Kerala" },
    { name: "pathiri", desc:"This is a kind of chapati made using rice flour . This is mainly served in kerala" },   
]

const Menu = () => {
  return (
    <div>
      <h2>Menu</h2>
        {dishes.map((dish, index) => (
            <div key={index}>
                <h3>{dish.name}</h3>
                <p>{dish.desc}</p>
            </div>
        ))}
    </div>
  )
}

export default Menu
