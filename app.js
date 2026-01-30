import React, { useCallback, useEffect, useState } from "react"
import ReactDom from "react-dom/client"



function GenratePassword(){

    const [Password, setPassword]= useState("")
    const [lenght, setlenght]= useState(0);
    const [checkNumber, setcheckNumber]=useState(false);
    const [checkChar,setcheckChar]=useState(false);

    
    // function CreatePassword(){
    //     let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

    //     if(checkNumber)
    //         str+="123456890";
    //     if(checkChar)
    //         str+="!@#$%^&*&()_-+=,.<>?/"

    //     let pass="";

    //     for(let i=0;i<lenght;i++){
    //         pass+=str[Math.floor(Math.random()*str.length)];
    //     }

    //     setPassword(pass);
    // }

    //  //CreatePassword();  // this will re render infinitely 
    

    // useEffect(()=>{
    //     CreatePassword();
    // },[lenght,checkChar,checkNumber]);


    // Here we introduce useCallback, it save reference of obj or fxn or var, after fxn  get over, in future,
    // when there use of that fxn or obj it use his reference. this help not to re initailise fxn everytime when it call,
    // 

    const CreatePassword=useCallback(()=>{
        let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

        if(checkNumber)
            str+="123456890";
        if(checkChar)
            str+="!@#$%^&*&()_-+=,.<>?/"

        let pass="";

        for(let i=0;i<lenght;i++){
            pass+=str[Math.floor(Math.random()*str.length)];
        }

        setPassword(pass);
    },[lenght,checkChar,checkNumber])
   
        
    
    useEffect(()=>{
        CreatePassword();
    },[CreatePassword]); // CreatePassword as dependancy me CreatePassword v likh skte h, ishka mtlb h agr,
    //CreatePassword me kch update hoga to CreatePassword call krna. Dependancy aise dal skte the [lenght,checkChar,checkNumber]
    
    return(
        <>
        <h1 style={{marginTop:"30px", textAlign:"center",color:"red"}}>Password Generator</h1>
        <h2>{Password}</h2>
        <div className="pass">
            <input type="range" max="20" onChange={(e)=>{setlenght(e.target.value)}}></input>
            <label>Length({lenght})</label>

            <input type="checkbox" onChange={()=>{setcheckNumber(!checkNumber)}}></input>
            <label>Number</label>

            <input type="checkbox" onChange={()=>{setcheckChar(!checkChar)}}></input>
            <label>Character</label>
        </div>
        </>
    )
}


const Reactroot=ReactDom.createRoot(document.getElementById('root'))
Reactroot.render(<GenratePassword/>)
