import express from 'express';
const router = express.Router();


import Person from '../models/Person.js';


// Post a new person
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const newPerson = new Person(data);
    const response = await newPerson.save();
    console.log('person saved');
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Get all persons
router.get('/', async (req, res) => {
  try {
    const data = await Person.find();
    console.log('person data fetched');
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Data not fetched' });
  }
});

router.get('/:workType',async (req,res)=>{
  try{
    const workType = req.params.workType;
    if(workType == 'chef' || workType == 'waiter' || workType == 'manager'){
      const response = await Person.find({work: workType});
      console.log("response fectched");
      res.status(200).json(response);
    }
    else{
      res.status(404).json({error:'Invalid work type'});
    }
  }
  catch(err){
    console.log(err);
    res.status(500).json({error:'Internal server error'});
  }
})

 router.put('/:id', async (req,res)=>{
    try{
        const personId = req.params.id;
        const updatedPersonData = req.body;

        const response = await Person.findByIdAndUpdate(personId,updatedPersonData,{
            new:true,
            runValidators: true
        })

        if(!response){
            return res.status(404).json({error:'Person not found'});
        }

        console.log('data updated');
        res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Invalid server error'});
    }
 });

router.delete('/:id',async (req,res)=>{
    try{
        const personId = req.params.id;

        const response = await Person.findByIdAndDelete(personId);

         if(!response){
            return res.status(404).json({error:'Person not found'});
        }

         console.log('data updated');
         res.status(200).json({error:'Person deleted successfully'});


    }
    catch(err){
         console.log(err);
         res.status(500).json({error:'Person not found'});
    }
})


export default router;
