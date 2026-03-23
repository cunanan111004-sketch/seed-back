const express=require('express');
const router=express.Router();
const seedController=require('../controllers/seedController');

//Routes to get all Seed
router.get('/seeds', seedController.getAllSeeds);

//Routes to search a Seed by id
router.get('/seeds/:id', seedController.getSeedById);

//Routes to create a new Seed
router.post('/seeds', seedController.createSeed);

//Routes to edit a Seed
router.put('/seeds', seedController.updateSeed);

//Routes to delete a Seed
router.delete('/seeds', seedController.deleteSeed);


module.exports=router; 