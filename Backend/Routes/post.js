const express = require("express");
const router = express.Router();
const {validationResult} = require("express-validator");
const Post = require("../Models/data");
const userData = require("../Middleware/userDate");
const multer = require("multer");
const path = require("path");

//fetching all the notes
router.get("/fetchPost",userData, async(req, res)=>{
    try{
        const post = await Post.find({user:req.user.id});
        res.json(post);
}       catch(error){
        console.error(error.message);
        res.status(500).send("Internal server error");
}
});

//multer setup for file upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, '/uploads'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({storage});

//adding a post
router.post("/addPost",userData, upload.single('image'), async(req, res)=>{
    try{
        const {caption} = req.body;
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({errors:errors.array()});
        }
        if(!caption || !req.file) {
            return res.status(400).json({error: "caption and image are required"})
        }

        const post = new Post({
            user:req.user.id,
            caption,
            image:req.file.filename
        });

        await post.save();
        res.status(200).json({message: "post added successfully"});
    }catch(err){
        console.error(err.message);
        res.status(500).send('server error');
    }
});

//updating the caption
router.put("/updateCaption/:id",userData, async(req, res) => {
    try{
    const text = req.body;
    //where is the id

    if (!text) {
        return res.status(400).json({ error: "Caption text is required" });
      }

      let post = await Post.findById(req.params.id);
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }

      if (post.user.toString() !== req.user.id) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      post.caption = text;
      await post.save();
      res.json ({message: "caption is updated", post});
    }catch(err){
        console.error(err.message);
        res.status(500).send('server error');
    }
});

//deleting the post
router.delete("/deletePost/:id",userData, async(req,res) =>{
    try{
        let post = await Post.findById(req.params.id);
        if(!post){
            return res.status(400).json({error: "post does not exist"});
        }
        if(post.user.toString() !== req.user.id){
            return res.status(401).json({error:"you are unauthorized"})
        }
        post = await Post.findByIdAndDelete(req.params.id)
        res.json({"success": "post has been deleted", post:post});
    }catch(error){
        console.error(error.message);
        res.status(500).send("internal server error");
    }
});



