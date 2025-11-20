const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

router.post('/register', async (req,res,next)=>{
  try{
    const {name,email,password} = req.body;
    if(!name||!email||!password) return res.status(400).json({msg:'Missing fields'});
    if(await User.findOne({email})) return res.status(400).json({msg:'Email exists'});
    const hashed = await bcrypt.hash(password,10);
    const user = await User.create({name,email,password:hashed});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});
    res.json({token, user:{id:user._id,name:user.name,email:user.email}});
  }catch(e){ next(e); }
});

router.post('/login', async (req,res,next)=>{
  try{
    const {email,password} = req.body;
    if(!email||!password) return res.status(400).json({msg:'Missing'});
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({msg:'Invalid'});
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({msg:'Invalid'});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});
    res.json({token, user:{id:user._id,name:user.name,email:user.email}});
  }catch(e){ next(e); }
});

router.get('/profile', auth, async (req,res,next)=>{
  try{
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  }catch(e){ next(e); }
});

module.exports = router;
