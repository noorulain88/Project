'use client'
// import { useState } from "react"
const { useState } = require("react");
// export default function Likes(){
//     const [Likes,setLikes] =useState(0)
//      console.log("likes value", Likes)
//     function Addition(){
//         setLikes(Likes +1)
//           console.log("addition likes",setLikes)
//     }
//     return <button onClick={Addition}>Likes: {Likes}</button>
// }
 export default function Likes(){
    const [likes,setlikes] = useState(0)
    console.log("likes ",likes)
    function Addition(){
        setlikes(likes +1)

    }
        function Subtraction(){
        setlikes(likes -1)

    }
        function ReSet(){
        setlikes(likes *0)

    }
    return <div>
        <button onClick={Addition}> likes {likes}</button>
        <br/>
        <button onClick={Subtraction}> unlike</button>
          <br/>
        <button onClick={ReSet}> reset</button>

    </div>
}




