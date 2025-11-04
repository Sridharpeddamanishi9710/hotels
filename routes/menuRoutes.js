import express from 'express';
const router = express.Router();

import menuItem from '../models/MenuItem.js'; // Use the correct singular import!

// Post a new menu item
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const newItem = new menuItem(data); // Use the correct model!
    const response = await newItem.save();
    console.log('menu item saved');
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' }); // FIXED
  }
});

// Get all menu items
router.get('/', async (req, res) => {
  try {
    const data = await menuItem.find();
    console.log('menu data fetched');
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Data not fetched' }); // FIXED
  }
});

router.get('/:nameType',async (req,res)=>{
  try{
    const nameType = req.params.nameType;
    if(nameType == 'Biryani' || nameType == 'Jalebi' || nameType == 'Paneer Tikka'){
      const response = await menuItem.find({name: nameType});
      console.log("response fectched");
      res.status(200).json(response);
    }
    else{
      res.status(404).json({error:'Invalid name type'});
    }
  }
  catch(err){
    console.log(err);
    res.status(500).json({error:'Internal server error'});
  }
})


export default router;
