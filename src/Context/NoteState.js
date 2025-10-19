import postContext from "./postContext";
import {useState, useCallback} from "react";
import NoteContext from "./NoteContext";

const PostState = (props) =>{
    const InitialPost = []
    const[posts, setPost] = useState(InitialPost)

const getPost = useCallback(async () => {
    const response = await fetch("",{
    method :"GET",
    headers : {
        "Content-Type" : "application/json",
        "auth_token": localStorage.getItem("token")//this means that the backend part for getting post must have middleware for verification
    },
});
const json = await response.json();
setPost(json);
}, []);

//deleting a post
const deletePost = async (id)=>{
console.log("deleting the post with id", id);
const response = await fetch("",{
    method :"DELETE",
    headers : {
        "Content-Type" : "application/json",
        "auth_token":localStorage.getItem("token")
    }
});
const json = response.json();
console.log(json);
const newPost = posts.filter((post)=>{
    return post._id !== id;
});
setPost(newPost);
}

//updating the post(caption)
const updateCaption = async(id, caption)=>{
    console.log("updating caption with id", id);
    const response = fetch("",{
        method:"PUT",
        headers : {
            "Content-Type" : "application/json",
            "auth_token" : localStorage.getItem("token")
        },
        body:JSON.stringify({caption})
    });
const json = await response.json();
console.log("updating the caption", json);
setPost(posts.map(post => post.id === id? {...post, caption}: post ));
}

return(
    <NoteContext.Provider value={{posts, getPost, deletePost, updateCaption}}>
    {props.children}
    </NoteContext.Provider>
)
}