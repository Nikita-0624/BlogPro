import React from 'react'
import {useState} from "react"

const AddPost = () => {

const [caption, setCaption] = useState("");
const [image, setImage] = useState(null);

const handleImageChange = (e) =>{
    setImage(e.target.files[0]);
}

    const handleSubmit = async(e)=>{
        e.preventDefault();

        //form data prepare
        const formData = new FormData();
        formData.append("caption", caption);
        formData.append("image", image);

        try{
            const response = await fetch("",{
                method: "POST",
                headers: {
                    "auth_token":localStorage.getItem("token")
                },
                body:formData,
            });

            const result = await response.json();
            console.log("post uploaded", result);

            if(response.ok){
                alert("post uploaded successfully");
                setCaption('');
                setImage(null);
            }else{
                alert("Failed to upload post.");
            }

        }catch(error){
            console.error("upload error", error);
        }
    };
  return (
    <div className="add-post-container" style={{ maxWidth: '500px', margin: 'auto', padding: '20px' }}>
      <h2>Share a New Post</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div>
          <label>Caption:</label><br />
          <textarea
            rows="3"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..."
            required
            style={{ width: "100%", marginBottom: "10px" }}
          />
        </div>

        <div>
          <label>Image:</label><br />
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
            style={{ marginBottom: "10px" }}
          />
        </div>

        <button type="submit">Upload Post</button>
      </form>
    </div>
  )
}

export default AddPost
